"use client";

import { useState } from "react";
import { Search, Mail, Eye, EyeOff } from "@keyline-icons/react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

export function InputGroupDemo() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="w-full max-w-md space-y-4">
      <Field>
        <FieldLabel htmlFor="search">Search</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <Search size={16} strokeWidth={1.75} aria-hidden />
          </InputGroupAddon>
          <InputGroupInput id="search" placeholder="Search records" type="search" />
        </InputGroup>
      </Field>

      <Field>
        <FieldLabel htmlFor="amount">Amount</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>₱</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id="amount" inputMode="decimal" placeholder="0.00" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>PHP</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Enter the amount in Philippine pesos.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <Mail size={16} strokeWidth={1.75} aria-hidden />
          </InputGroupAddon>
          <InputGroupInput id="email" type="email" placeholder="name@example.com" />
        </InputGroup>
      </Field>

      <Field>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            autoComplete="current-password"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((v) => !v)}
              size="icon-sm"
              variant="ghost"
            >
              {showPassword ? <EyeOff size={16} strokeWidth={1.75} aria-hidden /> : <Eye size={16} strokeWidth={1.75} aria-hidden />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>

      <Field>
        <FieldLabel htmlFor="website">Website</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id="website" placeholder="www.gov.ph" />
        </InputGroup>
      </Field>
    </div>
  );
}
