import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { React, useContext, useMemo } from "react";
import Column from "./Column";
import { DataContext } from "../DataContext";
import { produce } from "immer";

const Workspace = () => {
  const { data, setData, selectedBoardIndex } = useContext(DataContext);
  const columns = data[selectedBoardIndex]?.columns || [];
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
  );

  const createNewColumn = (num) => ({
    id: Date.now(),
    title: `New Column${num}`,
    tasks: [],
  });

  const addNewColumnHandler = () => {
    const num = data[selectedBoardIndex].columns.length;
    const newColumn = createNewColumn(num);
    setData((prev) => {
      const newData = produce(prev, (draft) => {
        draft[selectedBoardIndex].columns.push(newColumn);
      });
      // const newData = [...prev];
      // newData[selectedBoardIndex] = {
      //   ...newData[selectedBoardIndex],
      //   columns: [...newData[selectedBoardIndex].columns, newColumn],
      // };

      // TODO fill this return
      return newData;
    });
  };

  const onDragEndHandler = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeType = active.data.current?.type;

    const activeColumnId = active.data.current?.columnId;

    const overType = over.data.current?.type;

    const overColumnId =
      overType === "COLUMN" ? over.id : over.data.current?.columnId;

    if (activeId === overId) return;

    if (activeType === "COLUMN") {
      const oldIndex = columns.findIndex((column) => column.id === activeId);
      const newIndex = columns.findIndex((column) => column.id === overId);

      if (oldIndex === -1 || newIndex === -1) return;

      setData((prev) =>
        produce(prev, (draft) => {
          draft[selectedBoardIndex].columns = arrayMove(
            draft[selectedBoardIndex].columns,
            oldIndex,
            newIndex,
          );
        }),
      );

      return;
    }

    if (!activeColumnId || !overColumnId) return;
    if (activeColumnId === overColumnId) {
      const newColumns = columns.map((column) => {
        if (column.id === activeColumnId) {
          const oldIndex = column.tasks.findIndex(
            (task) => task.id === activeId,
          );
          const newIndex = column.tasks.findIndex((task) => task.id === overId);

          if (oldIndex === -1 || newIndex === -1) return column;

          return {
            ...column,
            tasks: arrayMove(column.tasks, oldIndex, newIndex),
          };
        }
        return column;
      });

      setData((prev) =>
        produce(prev, (draft) => {
          draft[selectedBoardIndex].columns = newColumns;
        }),
      );
    }
  };
  //
  const onDragOverHandler = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeColumnId = active.data.current?.columnId;

    const overType = over.data.current?.type;

    const overColumnId =
      overType === "COLUMN" ? overId : over.data.current?.columnId;

    if (!activeColumnId || !overColumnId) return;
    if (activeColumnId === overColumnId) return;

    const newColumns = columns.map((column) => {
      // 🟢 target column
      if (column.id === overColumnId) {
        if (column.tasks.some((task) => task.id === activeId)) {
          return column;
        }

        const sourceColumn = columns.find(
          (column) => column.id === activeColumnId,
        );

        if (!sourceColumn) return column;

        const activeTask = sourceColumn.tasks.find(
          (task) => task.id === activeId,
        );

        if (!activeTask) return column;

        const overIndex = column.tasks.findIndex((task) => task.id === overId);

        const tasks = [...column.tasks];

        if (overIndex >= 0) {
          tasks.splice(overIndex, 0, activeTask);
        } else {
          tasks.push(activeTask);
        }

        return { ...column, tasks };
      }

      // 🟢 source column
      if (column.id === activeColumnId) {
        return {
          ...column,
          tasks: column.tasks.filter((task) => task.id !== activeId),
        };
      }

      return column;
    });

    setData((prev) =>
      produce(prev, (draft) => {
        draft[selectedBoardIndex].columns = newColumns;
      }),
    );
  };
  const columnsIds = useMemo(() => {
    return columns?.map((column) => column.id) || [];
  }, [columns]);
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={onDragEndHandler}
      onDragOver={onDragOverHandler}
    >
      <div className="flex h-[calc(100vh-97px)] flex-1 gap-6 overflow-auto bg-light-grey p-6">
        <SortableContext
          items={columnsIds}
          strategy={horizontalListSortingStrategy}
          // items={tasksIds}
          // strategy={verticalListSortingStrategy}
        >
          {columns.length > 0 &&
            columns.map((item, index) => (
              <Column
                key={item.id}
                id={item.id}
                title={item.title}
                tasks={item.tasks}
                columnIndex={index}
              />
            ))}
        </SortableContext>
        <button
          className="w-72 shrink-0 self-start rounded-md bg-lines-light p-3 text-heading-l text-medium-grey"
          onClick={addNewColumnHandler}
        >
          + New Column
        </button>
      </div>
    </DndContext>
  );
};
export default Workspace;
