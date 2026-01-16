import Input from 'components/ui/Input'
import React from 'react'

const InputField = ({
    label,
    type,
    placeholder,
    required,
    name,
    value,
    onChange,
    error,
}) => {
    return (
        <Input
            label={label}
            type={type}
            placeholder={placeholder}
            required={required}
            name={name}
            value={value}
            onChange={onChange}
            error={error}
        />
    )
}

export default InputField