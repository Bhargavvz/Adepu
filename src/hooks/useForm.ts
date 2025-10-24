import { useState, useCallback } from 'react';

interface FormState<T> {
  values: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
}

interface UseFormProps<T> {
  initialValues: T;
  onSubmit: (values: T) => Promise<void>;
  validate?: (values: T) => Record<string, string>;
}

export function useForm<T extends Record<string, unknown>>({ initialValues, onSubmit, validate }: UseFormProps<T>) {
  const [state, setState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    isSubmitting: false,
  });

  const handleChange = useCallback((name: keyof T, value: T[keyof T]) => {
    setState(prev => ({
      ...prev,
      values: {
        ...prev.values,
        [name]: value,
      },
      errors: {
        ...prev.errors,
        [name as string]: '',
      },
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form if validation function is provided
    if (validate) {
      const errors = validate(state.values);
      if (Object.keys(errors).length > 0) {
        setState(prev => ({
          ...prev,
          errors,
        }));
        return;
      }
    }

    setState(prev => ({
      ...prev,
      isSubmitting: true,
      errors: {},
    }));

    try {
      await onSubmit(state.values);
    } catch (error) {
      // Handle submission errors
      setState(prev => ({
        ...prev,
        errors: {
          submit: (error as Error).message || 'An error occurred during submission',
        },
      }));
    } finally {
      setState(prev => ({
        ...prev,
        isSubmitting: false,
      }));
    }
  }, [state.values, onSubmit, validate]);

  const reset = useCallback(() => {
    setState({
      values: initialValues,
      errors: {},
      isSubmitting: false,
    });
  }, [initialValues]);

  return {
    ...state,
    handleChange,
    handleSubmit,
    reset,
  };
}