import { useState } from "react";
import { type ICleaningTemplate } from "../helpers/CleaningTemplates";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

export type CleaningTemplateProps = {
  templates: ICleaningTemplate[];
  onSelectTemplate: (template: ICleaningTemplate) => void; // callback till parent component
}

export const CleaningTemplate = ({ templates, onSelectTemplate }: CleaningTemplateProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ICleaningTemplate | null>(null);

  const handleSelect = (template: ICleaningTemplate) => {
    setSelectedTemplate(template);
    if (onSelectTemplate) onSelectTemplate(template);
  };

  return (
    <div className="flex flex-col">
      <Menu as="div" className="relative inline-block text-left mb-4">
        <MenuButton className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
          {selectedTemplate ? selectedTemplate.name : "Välj Städmall"}
        </MenuButton>

        <MenuItems className="absolute mt-2 w-56 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg outline-none">
          {templates.map((template, index) => (
            <MenuItem key={index}>
              {({ active }) => (
                <div
                  className={`${active ? 'bg-blue-500 text-white' : 'text-gray-900'} group flex rounded-md items-center w-full px-2 py-2 text-sm`}
                  onClick={() => handleSelect(template)}
                >
                  {template.name}
                </div>
              )}
            </MenuItem>
          ))}
        </MenuItems>
      </Menu>
    </div>
  );
};
