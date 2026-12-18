import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().trim().min(1, { error: 'Name is required' }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'Email is required' })
    .pipe(z.email({ error: 'Invalid email address' })),
  message: z
    .string()
    .trim()
    .min(1, { error: 'Message is required' })
    .min(5, { error: 'Message must be greater than 5 characters' })
    .max(16, { error: 'Message must be less than 16 characters' }),
});

type FormValues = z.infer<typeof formSchema>;

const MultifieldFormWithReactHook = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const watchedValues = watch();

  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const onSubmit = (data: FormValues) => {
    setSubmittedData(data);
    reset();
  };

  const onClear = () => {
    setSubmittedData(null);
    reset();
  };

  return (
    <>
      <div>
        <h1 className="text-center text-3xl font-bold">Insert User Form</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-md mx-auto space-y-4 mt-8"
        >
          <div>
            <input
              {...register('name')}
              type="text"
              className="w-full rounded px-4 py-2 border"
              placeholder="Name"
            />
            {errors.name && (
              <p className="text-cf-dark-red text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <input
              {...register('email')}
              className="w-full rounded px-4 py-2 border"
              placeholder="Email"
            />
            {errors.email && (
              <p className="text-cf-dark-red text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <textarea
              {...register('message')}
              className="w-full border rounded px-4 py-2"
              placeholder="Message"
            ></textarea>
            {errors.message && (
              <p className="text-cf-dark-red text-sm mt-1">
                {errors.message.message}
              </p>
            )}
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-cf-dark-red text-white rounded cursor-pointer">
              Submit
            </button>
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 bg-cf-dark-gray text-white rounded cursor-pointer"
            >
              Clear
            </button>
          </div>
        </form>

        <div className="flex gap-4 mt-6 max-w-md mx-auto border-t pt-4 space-y-2">
          <h3 className="font-semibold underline underline-offset-3 mb-2">
            Live Preview
          </h3>
          <p>
            <strong>Name:</strong>
            {watchedValues.name}
          </p>
          <p>
            <strong>Email:</strong>
            {watchedValues.email}
          </p>
          <p>
            <strong>Message:</strong>
            {watchedValues.message}
          </p>
        </div>
        {submittedData && (
          <div className="flex flex-col gap-4 mt-6 max-w-md mx-auto border-t pt-4 space-y-2">
            <h3 className="font-semibold mb-2">Submitted Data</h3>
            <p>
              <strong>Name: </strong>
              {submittedData.name}
            </p>
            <p>
              <strong>Email: </strong>
              {submittedData.email}
            </p>
            <p>
              <strong>Message: </strong>
              {submittedData.message}
            </p>
          </div>
        )}
      </div>
    </>
  );
};
export default MultifieldFormWithReactHook;
