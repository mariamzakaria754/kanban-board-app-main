import TextField from "./TextField";
import iconCross from "../assets/icon-cross.svg";
import Button from "./Button";
import { useContext, useState } from "react";
import { DataContext } from "../DataContext";

const AddNewBoardForm = ({
  toggleDialog,
  boardId,
  columns = [{ id: Date.now() }],

  title,
}) => {
  const [columnsArray, setColumnsArray] = useState(columns);

  const {
    setData,

    setSelectedBoardIndex,
  } = useContext(DataContext);
  const removeColumnHandler = (id) => {
    setColumnsArray((prev) => prev.filter((column) => column.id !== id));
  };
  const addNewColumnHandler = () => {
    setColumnsArray((prev) => [
      ...prev,

      { id: Date.now(), title: "", tasks: [] },
    ]);
  };
  const createNewColumnsArray = (formData, columnsArray, boardId) => {
    return columnsArray.map((column) => {
      return {
        id: column.id,
        title: formData.get(column.id),

        tasks: boardId ? column.tasks || [] : [],
      };
    });
  };

  const updateData = (boardName, newColumnsArray, setData, boardId) => {
    setData((prev) => {
      let newData;
      // console.log(boardName, newColumnsArray, boardId);

      if (boardId) {
        newData = prev.map((item) => {
          if (item.id === boardId) {
            return {
              ...item,
              title: boardName,
              columns: newColumnsArray,
            };
          }
          return item;
        });
        // console.log({ newData });
      } else {
        newData = [
          ...prev,
          {
            id: Date.now(),
            title: boardName,
            columns: newColumnsArray,
          },
        ];
        setSelectedBoardIndex(prev.length);
      }
      return newData;
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const boardName = formData.get("boardName");
    const newColumnsArray = createNewColumnsArray(
      formData,
      columnsArray,
      boardId,
    );
    updateData(boardName, newColumnsArray, setData, boardId);
    toggleDialog(false);
  };
  return (
    <form onSubmit={handleFormSubmit}>
      <div>
        <h3 className="pb-2 pt-6 text-body-m text-medium-grey">Name</h3>

        <TextField
          placeholder="e.g. Web Design"
          name="boardName"
          required
          defaultValue={title}
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="pt-6 text-body-m text-medium-grey">Columns</h3>
        {columnsArray.map((obj) => (
          <div key={obj.id} className="flex items-center gap-4">
            <TextField
              placeholder="e.g. Web Design"
              name={obj.id}
              defaultValue={obj.title}
              required
            />
            <button type="button" onClick={() => removeColumnHandler(obj.id)}>
              <img src={iconCross} alt="icon cross" />
            </button>
          </div>
        ))}

        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={addNewColumnHandler}
        >
          + Add New Column
        </Button>
      </div>
      <div className="mt-6">
        <Button type="submit" variant="primary" size="lg" isFullWidth>
          {boardId ? "Update" : "Create New"} Board
        </Button>
      </div>
    </form>
  );
};
export default AddNewBoardForm;
