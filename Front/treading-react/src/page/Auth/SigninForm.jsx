"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { login } from "../../Auth/Action"
import {useDispatch} from "react-redux"
import { useNavigate } from "react-router-dom"

// ✅ schema validate
const formSchema = z.object({
  email: z.string().min(1, "Required"),
  password: z.string().min(1, "Required"),
});

const SigninForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(login({data,navigate}))
    console.log(data)
  };

  return (
    <div className="px-10 py-2">
            <h1 className="text-xl font-bold text-center pb-3">Login</h1>

    <form 
      onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <Input {...field} className="border w-full border-gray-700 p-5"
               placeholder="" />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Password</FieldLabel>
              <Input
                {...field}
                type="password"
                className="border w-full border-gray-700 p-5"
                placeholder="*********"
              />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        

      </FieldGroup>
      {/* Submit */}
      <Button type="submit" className="w-full py-6 border-full" disabled={form.formState.isSubmitting}>
        Login
      </Button>
    </form>
    </div>
  );
};

export default SigninForm;