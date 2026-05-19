const CustomSelect = (
    {
        label = 'Select an option',
        optionsList = [],
        onOptionSelected = () =>{}
    }
) => {
  return (
    <div>
      <form className="max-w-sm mx-auto">
        <label
          for="countries"
          class="block mb-2.5 text-sm font-medium text-heading"
        >
          {label}
        </label>
        <select
          onChange={onOptionSelected}
          id="countries"
          class="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
        >
          {optionsList?.map((option, index) => (
            <option value={index}>{option}</option>
          ))}
        </select>
      </form>
    </div>
  );
};

export default CustomSelect;
