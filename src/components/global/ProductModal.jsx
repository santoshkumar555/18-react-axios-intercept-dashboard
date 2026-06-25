import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import EditProductForm from "../global/EditProductForm";

const boxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

export default function ProductModal({
  open,
  onClose,
  product,
  mode,
  setUpdate,
}) {
  if (!product) return null;

  const discountedPrice = product.discount
    ? (product.price - (product.price * product.discount) / 100).toFixed(2)
    : Number(product.price).toFixed(2);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={boxStyle}>
        {/* Modal Container */}
        <div
          className="
    relative
    w-[80vw] max-w-225
    max-h-[80vh] sm:max-h-[90vh]
    rounded-2xl
    bg-rose-50
    shadow-xl
    overflow-y-auto
  "
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 bg-rose-100 border-b">
            <h2 className="font-bold text-xl text-rose-800 underline underline-offset-4">
              {mode === "edit" ? "Edit Product" : product.name}
            </h2>

            <IconButton
              onClick={onClose}
              className="text-rose-700 hover:text-rose-900 hover:bg-rose-200"
            >
              <CloseIcon />
            </IconButton>
          </div>

          {/* VIEW MODE */}
          {mode === "view" && (
            <div className="px-6 py-6 bg-rose-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Image */}
                <img
                  src={product.image}
                  alt="product"
                  className="w-full h-96 object-cover rounded-xl border border-rose-200"
                />

                {/* Details */}
                <div className="space-y-2 text-gray-700">
                  <p className="text-green-700 font-semibold">
                    {product.discount}% ₹{discountedPrice}
                  </p>

                  <p className="text-sm text-gray-400 line-through">
                    M.R.P: ₹{product.price}
                  </p>

                  <p>
                    <span className="font-semibold text-rose-700">
                      Material:
                    </span>{" "}
                    {product.material}
                  </p>

                  <p>
                    <span className="font-semibold text-rose-700">
                      Category:
                    </span>{" "}
                    {product.category}
                  </p>

                  <p>
                    <span className="font-semibold text-rose-700">
                      Quantity Sold:
                    </span>{" "}
                    {product.quantity}
                  </p>

                  <p>
                    <span className="font-semibold text-rose-700">
                      Average Rating:
                    </span>{" "}
                    {product.rating}
                  </p>

                  <p>
                    <span className="font-semibold text-rose-700">Tags:</span>{" "}
                    {product.tags}
                  </p>

                  <p className="pt-3 leading-relaxed">{product.description}</p>
                </div>
              </div>
            </div>
          )}

          {/* EDIT MODE */}
          {mode === "edit" && (
            <div className="px-6 py-6 bg-rose-50">
              <EditProductForm
                initialValues={product}
                id={product.id}
                setUpdate={setUpdate} // ✅ forward it
                onClose={onClose}
              />
            </div>
          )}
        </div>
      </Box>
    </Modal>
  );
}
