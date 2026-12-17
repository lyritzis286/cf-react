import { useState } from 'react';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().trim().min(1, { error: 'Name is required' }),
  email: z
    .email({ error: 'Invalid email address' })
    .min(1, { error: 'Email is required' }),
  message: z
    .string()
    .trim()
    .min(5, { error: 'Message must be greater than 5 characters' })
    .max(8, { error: 'Message must be less than 8 characters' })
    .min(1, { error: 'Message is required' }),
});

type FormValues = z.infer<typeof formSchema>;

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const initialValues = {
  name: '',
  email: '',
  message: '',
};

const emailRegex =
  /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/;

const MultifieldFormWithZod = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validateForm = (): boolean => {
    const result = formSchema.safeParse(values);
    if (!result.success) {
      const newErrors: FormErrors = {};
      console.log(result.error);
      console.log(result.error.issues);
      result.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as keyof FormValues;
        newErrors[fieldName] = issue.message;
      });
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid) {
      setValues(values);
      setSubmittedData(values);
    }
  };

  const handleClear = () => {
    setValues(initialValues);
    setSubmittedData(null);
    setErrors({});
  };

  return (
    <>
      <div>
        <h1 className="text-center text-3xl font-bold">Insert User Form</h1>
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto space-y-4 mt-8"
        >
          <div>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              className="w-full rounded px-4 py-2 border"
              placeholder="Name"
            />
            {errors.name && (
              <p className="text-cf-dark-red text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className="w-full rounded px-4 py-2 border"
              placeholder="Email"
            />
            {errors.email && (
              <p className="text-cf-dark-red text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2"
              placeholder="Message"
            ></textarea>
            {errors.message && (
              <p className="text-cf-dark-red text-sm mt-1">{errors.message}</p>
            )}
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-cf-dark-red text-white rounded cursor-pointer">
              Submit
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2 bg-cf-dark-gray text-white rounded cursor-pointer"
            >
              Clear
            </button>
          </div>
        </form>
        {submittedData && (
          <div className="flex gap-4 mt-6 max-w-md mx-auto border-t pt-4 space-y-2">
            <p>
              <strong>Name:</strong>
              {submittedData.name}
            </p>
            <p>
              <strong>Email:</strong>
              {submittedData.email}
            </p>
            <p>
              <strong>Message:</strong>
              {submittedData.message}
            </p>
          </div>
        )}
      </div>
    </>
  );
};
export default MultifieldFormWithZod;
