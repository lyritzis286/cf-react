import { useState } from 'react';

type FormValues = {
  name: string;
  email: string;
  message: string;
};

const initialValues = {
  name: '',
  email: '',
  message: '',
};

const MultifieldForm = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setSubmittedData(values);
    setValues(initialValues);
  };

  const handleClear = () => {
    setValues(initialValues);
    setSubmittedData(null);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 mt-8">
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          className="w-full rounded px-4 py-2 border"
          placeholder="Name"
          required
        />
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          className="w-full rounded px-4 py-2 border"
          placeholder="Email"
          required
        />
        <textarea
          name="message"
          value={values.message}
          onChange={handleChange}
          className="w-full border rounded px-4 py-2"
          placeholder="Message"
          minLength={5}
          required
        ></textarea>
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
    </>
  );
};
export default MultifieldForm;
