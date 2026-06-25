import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Rating from "@mui/material/Rating";
import IconButton from "@mui/material/IconButton";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CustomToolbar from "./global/CustomToolbar";
import newAxios from "../utils/axiosInstance";
import ProductModal from "./global/ProductModal";

export default function ProductList() {
    const [productRows, setProductRows] = useState([]); // Backend se aaya category data, MUI DataGrid rows ke liye
    const [productUpdate, setProductUpdate] = useState(0);
    // useEffect ko dobara trigger karne ke liye counter state, jab delete/update hota hai tab value increment hoti hai
    const [open, setOpen] = useState(false);
    const [data, setData] = useState(null);
    const [mode, setMode] = useState(null);

    const handleDeleteClick = async (id, name) => {
        toast.loading("Deleting Category...");
        const reply = confirm(`Do you want to delete this ${name}`);

        if (reply) {
            await newAxios
                .delete(`product/${id}`)
                .then((response) => {
                    console.log(response);
                    setProductUpdate((prev) => prev + 1);
                    toast.success("Category deleted successfully 🎉");
                })
                .catch((err) => {
                    toast.error(err.message);
                });
        }
        toast.dismiss();
    };
    const columns = [
        {
            field: "id",
            headerName: "ID",
            width: 75,
            align: "center",
            headerAlign: "center",
        },

        {
            field: "name",
            headerName: "Product Name",
            width: 225,
            align: "left",
            headerAlign: "left",
        },

        {
            field: "image",
            headerName: "Image",
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <div
                    className="w-11 h-11 rounded-full bg-center bg-cover mx-auto mt-1"
                    style={{ backgroundImage: `url(${params.value})` }}
                />
            ),
        },

        {
            field: "material",
            headerName: "Material",
            align: "center",
            headerAlign: "center",
        },

        {
            field: "category",
            headerName: "Category",
            width: 115,
            align: "center",
            headerAlign: "center",
        },

        {
            field: "price",
            headerName: "Price (₹)",
            align: "center",
            headerAlign: "center",
        },

        {
            field: "discount",
            headerName: "Discount (₹)",
            width: 115,
            align: "center",
            headerAlign: "center",
        },

        {
            field: "totalRevenue",
            headerName: "Sold (₹)",
            align: "center",
            headerAlign: "center",
        },

        {
            field: "quantity",
            headerName: "Stock",
            align: "center",
            headerAlign: "center",
        },

        {
            field: "tags",
            headerName: "Tags",
            width: 115,
            align: "center",
            headerAlign: "center",
        },

        {
            field: "rating",
            headerName: "Rating",
            width: 115,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <Rating
                    value={Number(params.value)}
                    precision={0.5}
                    readOnly
                    size="small"
                />
            ),
        },

        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            width: 160,
            align: "center",
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex border-2 border-rose-300 rounded-lg mt-1 justify-center">
                    <IconButton
                        onClick={() => {
                            setOpen(true);
                            setMode("view");
                            setData(params.row);
                        }}
                    >
                        <VisibilityIcon className="text-rose-500" />
                    </IconButton>

                    <IconButton
                        onClick={() => {
                            setData(params.row); // selected product
                            setMode("edit"); // edit mode
                            setOpen(true); // open modal
                        }}
                    >
                        <EditIcon className="text-red-700" />
                    </IconButton>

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

    useEffect(() => {
        newAxios
            .get("/product")
            .then((response) => {
                setProductRows(response.data);
            })
            .catch((error) => {
                console.error("Error fetching categories:", error);
            });
    }, [productUpdate]);

    return (
        <Box
            sx={{
                bgcolor: "white",
                borderRadius: 2,
                boxShadow: 1,
            }}
        >
            <Box
                sx={{
                    bgcolor: "#ffe4e6", // rose-100
                    color: "#9f1239", // rose-800
                    fontWeight: 600,
                    px: 2,
                    py: 1,
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                }}
            >
                Product List
            </Box>

            <Box sx={{ height: 600 }}>
                <DataGrid
                    rows={productRows}
                    columns={columns}
                    disableRowSelectionOnClick
                    slots={{ toolbar: CustomToolbar }}
                    showToolbar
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
            <ProductModal
                open={open}
                onClose={() => setOpen(false)}
                product={data}
                mode={mode}
                setUpdate={setProductUpdate}
            />
        </Box>
    );
}
