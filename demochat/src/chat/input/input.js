import React from 'react'

const Input = ({
  label = '',
  name = '',
  type = 'text',
  className = '',
  inputClassName = '',
  isRequired = true,
  placeholder = '',
  value = '',
  onChange = () => { },
  onPressEnter = () => { },
  focussed = () => {}
}) => {
  let validatePressEnter = (e) => {
    if (e.key === 'Enter' && value?.length > 0) {
      const inputElement = document.getElementById(name);
      inputElement?.blur();
      onPressEnter(true);
    }
  }

  let validateFocus = (e) => {
    focussed(true);
  }

  let validateBlur = (e) => {
    focussed(false);
  }

  return (
    <div className={`${className}`}>
      <label for={name} className="block text-sm font-medium text-gray-800">{label}</label>
      <input type={type} id={name} className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 ${inputClassName}`} placeholder={placeholder} required={isRequired} value={value} onChange={onChange} onKeyDown={validatePressEnter} onFocus={validateFocus} onBlur={validateBlur} />
    </div>
  )
}

export default Input