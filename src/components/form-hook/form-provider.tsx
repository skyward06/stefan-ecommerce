import { PropsWithChildren } from "react";
import {
  FieldValues,
  UseFormReturn,
  FormProvider as ReactHookFormProvider
} from "react-hook-form";

interface Props<T extends FieldValues> extends PropsWithChildren {
  methods: UseFormReturn<T>;
  onSubmit: VoidFunction;
}

export function FormProvider<T extends FieldValues>({
  children,
  methods,
  onSubmit
}: Props<T>) {
  return (
    <ReactHookFormProvider {...methods}>
      <form onSubmit={onSubmit}>{children}</form>
    </ReactHookFormProvider>
  );
}
