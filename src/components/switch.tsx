import * as React from 'react';
import Switch from '@mui/material/Switch';
import { alpha, styled } from '@mui/material/styles';

const CustomSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: "#009689",
    '&:hover': {
      backgroundColor: alpha("#009689", theme.palette.action.hoverOpacity),
    },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: "#009689",
  },
}));


interface SwitchButtonProps {
  checked?: boolean;                  
  defaultChecked?: boolean;           
  onChange?: (checked: boolean) => void;
}

export default function SwitchButton({
  checked,
  defaultChecked = false,
  onChange,
}: SwitchButtonProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);

  const isControlled = checked !== undefined;
  const value = isControlled ? checked : internalChecked;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(event.target.checked);
    }
    onChange?.(event.target.checked);
  };

  return (
    <CustomSwitch
      checked={value}
      onChange={handleChange}
    />
  );
}
