import { ChevronDown, Check } from 'lucide-react';
import * as Select from '@radix-ui/react-select';

interface FilterOption {
  value: string;
  label: string;
}

interface FilterDropdownProps {
  value: string;
  onValueChange: (value: string) => void;
  options: FilterOption[];
  placeholder: string;
}

export function FilterDropdown({ value, onValueChange, options, placeholder }: FilterDropdownProps) {
  const selectedOption = options.find(opt => opt.value === value);

  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      <Select.Trigger className="inline-flex items-center justify-between gap-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-gray-50 transition-colors min-w-[180px]">
        <Select.Value>
          {selectedOption?.label || placeholder}
        </Select.Value>
        <Select.Icon>
          <ChevronDown size={16} className="text-gray-500" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
          <Select.Viewport className="p-1">
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="relative flex items-center gap-2 px-8 py-2 text-sm text-gray-900 rounded cursor-pointer select-none hover:bg-gray-100 focus:bg-gray-100 outline-none data-[state=checked]:bg-blue-50 data-[state=checked]:text-blue-600"
              >
                <Select.ItemIndicator className="absolute left-2">
                  <Check size={16} />
                </Select.ItemIndicator>
                <Select.ItemText>{option.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
