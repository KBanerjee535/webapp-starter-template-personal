import { NavLink } from '@mantine/core';
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function MenuLink({
  text,
  activeMenuPaths,
  link,
  children,
  onClick,
}: {
  text: string;
  activeMenuPaths?: string;
  link: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (activeMenuPaths && location.pathname) {
      setIsActive(location.pathname.includes(activeMenuPaths));
    }
  }, [location.pathname, activeMenuPaths]);

  return (
    <NavLink
      onClick={onClick}
      data-testid={text}
      component={Link}
      to={link}
      active={isActive}
      label={text}>
      {children && children}
    </NavLink>
  );
}
