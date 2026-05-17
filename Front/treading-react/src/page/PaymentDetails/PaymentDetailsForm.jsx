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
import { useDispatch } from "react-redux"
import { addPaymentDetails } from "../../State/Withdrawal/Action"

// ✅ schema validate
const formSchema = z.object({
  accountHolderName: z.string().min(3, "Required"),
  ifsc: z.string().min(5, "Invalid IFSC"),
  accountNumber: z.string().min(8, "Invalid account number"),
  bankName: z.string().min(2, "Required"),
});

const PaymentDetailsForm = () => {
  
  const dispatch = useDispatch()
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountHolderName: "",
      ifsc: "",
      accountNumber: "",
      bankName: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(addPaymentDetails({
      paymentDetails:data,
      jwt:localStorage.getItem("jwt")
    }))
    console.log(data)
  };

  return (
    <div className="px-10 py-2">
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 px-6 py-4"
    >
      <FieldGroup>

        {/* Account Holder Name */}
        <Controller
          name="accountHolderName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Account Holder Name</FieldLabel>
              <Input {...field} placeholder="Stephen Ka" />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* IFSC */}
        <Controller
          name="ifsc"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>IFSC Code</FieldLabel>
              <Input {...field} placeholder="HSBC9928" />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Account Number */}
        <Controller
          name="accountNumber"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Account Number</FieldLabel>
              <Input {...field} placeholder="928367715" />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        {/* Bank Name */}
        <Controller
          name="bankName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Bank Name</FieldLabel>
              <Input {...field} placeholder="HongKong Bank" />
              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

      </FieldGroup>

      {/* Submit */}
      <Button type="submit" className="w-full py-5" disabled={form.formState.isSubmitting}>
        Save Payment Details
      </Button>
    </form>
    </div>
  );
};

export default PaymentDetailsForm;