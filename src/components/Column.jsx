import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useContext } from "react";
import Card from "./Card";
import { DataContext } from "../DataContext";
import { produce } from "immer";
/**
 * Column component
 *
 * @param {object} props
 * @param {string} props.title
 * @param {{id: string | number, title: string, description: string}[]} props.tasks
 *
 * @returns {JSX.Element}
 */

const Column = ({ id, title, tasks = [], columnIndex }) => {
  const { data, setData, selectedBoardIndex } = useContext(DataContext);
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id,
      data: {
        type: "COLUMN",
        columnId: id,
      },
    });
  const { setNodeRef: setDroppableRef } = useDroppable({
    id,
    data: {
      columnId: id,
    },
  });

  const setRefs = (node) => {
    setNodeRef(node);
    setDroppableRef(node);
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const createNewTask = () => ({
    id: Date.now(),
    title: "New Task",
  });
  const createNewColumnArray = (dataArray, boardIndex, newTask) => {
    return dataArray[boardIndex].columns.map((column) => {
      if (column.id === id) {
        return {
          ...column,
          tasks: [...column.tasks, newTask],
        };
      }
      return column;
    });
  };

  const addNewTaskHandler = () => {
    const newTask = createNewTask();
    const newColumns = createNewColumnArray(data, selectedBoardIndex, newTask);

    setData((prev) => {
      const newData = produce(prev, (draft) => {
        draft[selectedBoardIndex].columns = newColumns;
      });
      // const newData = [...prev];
      // newData[selectedBoardIndex] = {
      //   ...newData[selectedBoardIndex],
      //   columns: newColumns,
      // };
      return newData;
    });
  };

  const onDeleteHandler = () => {
    if (
      window.confirm(`Are you sure you want to delete this Column '${title}'?`)
    ) {
      setData((prev) => {
        const newData = produce(prev, (draft) => {
          draft[selectedBoardIndex].columns = draft[
            selectedBoardIndex
          ].columns.filter((column) => column.id !== id);
        });
        return newData;
      });
    }
  };

  return (
    <div
      ref={setRefs}
      style={style}
      className="flex w-72 shrink-0 flex-col self-start rounded-lg bg-lines-light px-2 shadow"
    >
      <h2
        {...attributes}
        {...listeners}
        className="group/column relative top-0 rounded bg-lines-light px-2 py-4 text-heading-s"
      >
        {title}({tasks?.length})
        <button
          className="absolute bottom-0 right-0 top-0 p-2 text-body-m text-red opacity-0 duration-300 focus:opacity-100 group-hover/column:opacity-100"
          onClick={onDeleteHandler}
        >
          Delete
        </button>
      </h2>
      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="mb-5 flex flex-col gap-5">
          {tasks.map((task, index) => (
            <Card
              key={task.id}
              title={task.title}
              cardId={task.id}
              columnId={id}
              cardIndex={index}
              columnIndex={columnIndex}
            />
          ))}
        </div>
      </SortableContext>
      <button
        className="-mx-2 mt-auto border-t border-light-grey bg-lines-light px-2 py-4 text-heading-m text-medium-grey"
        onClick={addNewTaskHandler}
      >
        + Add New Task
      </button>
    </div>
  );
};
export default Column;
