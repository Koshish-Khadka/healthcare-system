/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Control,
  FieldPath,
  FieldValues,
  ControllerRenderProps,
} from "react-hook-form";

interface CustomInputProps<T extends FieldValues> {
  type: "input" | "select" | "checkbox" | "switch" | "radio" | "textarea";
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  inputType?: "text" | "email" | "password" | "date";
  selectList?: { label: string; value: string }[];
  defaultValue?: string;
}

const RenderInput = <T extends FieldValues>({
  field,
  props,
}: {
  field: ControllerRenderProps<T, FieldPath<T>>;
  props: CustomInputProps<T>;
}) => {
  switch (props.type) {
    case "input":
      return (
        <FormControl>
          <Input
            type={props.inputType ?? "text"}
            placeholder={props.placeholder}
            {...field}
          />
        </FormControl>
      );
  }
};

export function CustomInput<T extends FieldValues>(props: CustomInputProps<T>) {
  const { name, label, control, type } = props;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          {type !== "radio" && type !== "checkbox" && (
            <FormLabel>{label}</FormLabel>
          )}

          <RenderInput field={field} props={props} />

          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export default CustomInput;
