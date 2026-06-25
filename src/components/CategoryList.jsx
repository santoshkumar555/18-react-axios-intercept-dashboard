import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CustomToolbar from "./global/CustomToolbar";
import newAxios from "../utils/axiosInstance";
import CategoryModal from "./global/CategoryModal";

export default function CategoryList() {
  const [categoryRows, setCategoryRows] = useState([]);
  const [categoryUpdate, setCategoryUpdate] = useState(0);

  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [mode, setMode] = useState(null);

  /* -------- DELETE -------- */
  const handleDeleteClick = async (id, name) => {
    toast.loading("Deleting Category...");

    if (confirm(`Do you want to delete ${name}?`)) {
      try {
        await newAxios.delete(`/category/${id}`);
        toast.success("Category deleted successfully 🎉");
        setCategoryUpdate((prev) => prev + 1);
      } catch (err) {
        toast.error(err.message);
      }
    }
    toast.dismiss();
  };

  /* -------- TABLE COLUMNS -------- */
  const columns = [
    { field: "id", headerName: "ID", width: 75 },

    {
      field: "name",
      headerName: "Category Name",
      flex: 1,
    },

    {
      field: "image",
      headerName: "Image",
      width: 120,
      renderCell: (params) => (
        <div
          className="w-11 h-11 rounded-full bg-cover bg-center mx-auto"
          style={{ backgroundImage: `url(${params.value})` }}
        />
      ),
    },

    {
      field: "description",
      headerName: "Description",
      flex: 2,
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      sortable: false,
      renderCell: (params) => (
        <div className="flex border-2 border-rose-300 rounded-lg justify-center">
          {/* VIEW */}
          <IconButton
            onClick={() => {
              setSelectedCategory(params.row);
              setMode("view");
              setOpen(true);
            }}
          >
            <VisibilityIcon className="text-rose-500" />
          </IconButton>

          {/* EDIT */}
          <IconButton
            onClick={() => {
              setSelectedCategory(params.row);
              setMode("edit");
              setOpen(true);
            }}
          >
            <EditIcon className="text-red-700" />
          </IconButton>

          {/* DELETE */}
          <IconButton
            onClick={() =>
              handleDeleteClick(params.row.id, params.row.name)
            }
          >
            <DeleteIcon className="text-red-900" />
          </IconButton>
        </div>
      ),
    },
  ];

  /* -------- FETCH -------- */
  useEffect(() => {
    newAxios
      .get("/category")
      .then((res) => setCategoryRows(res.data))
      .catch(console.error);
  }, [categoryUpdate]);

  return (
    <Box bgcolor="white" borderRadius={2} boxShadow={1}>
      <Box
        sx={{
          bgcolor: "#ffe4e6",
          color: "#9f1239",
          fontWeight: 600,
          px: 2,
          py: 1,
        }}
      >
        Category List
      </Box>

      <Box sx={{ height: 600 }}>
        <DataGrid
          rows={categoryRows}
          columns={columns}
          disableRowSelectionOnClick
          slots={{ toolbar: CustomToolbar }}
                    sx={{
            "& .MuiDataGrid-columnHeaderTitle": {
              fontFamily: "'Rubik', sans-serif",
              fontWeight: 700,
              color: "#9f1239",
            },
            "& .MuiDataGrid-cell": {
              fontFamily: "'Rubik', sans-serif",
              fontSize: "1rem",
            },
          }}
        />
      </Box>

      <CategoryModal
        open={open}
        onClose={() => setOpen(false)}
        category={selectedCategory}
        mode={mode}
        setUpdate={setCategoryUpdate}
      />
    </Box>
  );
}
