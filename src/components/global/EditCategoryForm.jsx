import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import newAxios from "../../utils/axiosInstance";

/* -------- VALIDATION -------- */
const CategorySchema = Yup.object({
  name: Yup.string().required("Category name is required"),
  image: Yup.string().url("Invalid URL").required("Image URL required"),
  description: Yup.string().required("Description is required"),
});

/* -------- COMPONENT -------- */
export default function EditCategoryForm({
  initialValues,
  id,
  setUpdate,
  onClose,
}) {
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await newAxios.put(`/category/${id}`, values);
      toast.success("Category updated successfully 🎉");
      setUpdate((prev) => prev + 1);
      onClose();
    } catch (err) {
      toast.error(err.message || "Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={CategorySchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {() => (
        <Form className="space-y-6">

          <div className="border border-rose-300 rounded-md p-4 space-y-4">
            <h3 className="font-semibold text-blue-600">
              Category Information
            </h3>

            <Input name="name" label="Category Name" />
            <Input name="image" label="Image URL" />
            <Textarea name="description" label="Description" />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md"
          >
            Update Category
          </button>
        </Form>
      )}
    </Formik>
  );
}

/* -------- UI HELPERS -------- */
const Input = ({ name, label }) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Field
      name={name}
      className="w-full rounded-md border border-gray-300 px-3 py-2
                 focus:outline-none focus:ring-2 focus:ring-rose-400"
    />
    <ErrorMessage name={name} component="p" className="text-xs text-red-500" />
  </div>
);

const Textarea = ({ name, label }) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Field
      as="textarea"
      rows={4}
      name={name}
      className="w-full rounded-md border border-gray-300 px-3 py-2
                 focus:outline-none focus:ring-2 focus:ring-rose-400"
    />
    <ErrorMessage name={name} component="p" className="text-xs text-red-500" />
  </div>
);
