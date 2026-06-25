import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import EditCategoryForm from "./EditCategoryForm";

const boxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

export default function CategoryModal({
  open,
  onClose,
  category,
  mode,
  setUpdate,
}) {
  if (!category) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={boxStyle}>
        <div className="relative w-[95vw] max-w-225 max-h-[85vh] overflow-y-auto rounded-2xl bg-rose-50 shadow-xl">

          {/* HEADER */}
          <div className="flex justify-between items-center px-6 py-4 bg-rose-100 border-b">
            <h2 className="font-bold text-xl text-rose-800 underline underline-offset-4">
              {mode === "edit" ? "Edit Category" : category.name}
            </h2>

            <IconButton onClick={onClose}>
              <CloseIcon className="text-rose-700" />
            </IconButton>
          </div>

          {/* VIEW */}
          {mode === "view" && (
            <div className="px-6 py-6 flex flex-col sm:flex-row gap-6">
              <img
                src={category.image}
                alt="Category"
                className="w-40 h-48 rounded-xl object-cover border-2 border-green-900"
              />
              <div className="flex items-center text-gray-700">
                {category.description}
              </div>
            </div>
          )}

          {/* EDIT */}
          {mode === "edit" && (
            <div className="px-6 py-6">
              <EditCategoryForm
                initialValues={category}
                id={category.id}
                setUpdate={setUpdate}
                onClose={onClose}
              />
            </div>
          )}
        </div>
      </Box>
    </Modal>
  );
}
