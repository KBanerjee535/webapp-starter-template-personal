import { Box, Group, UnstyledButton, Collapse } from '@mantine/core';
import { useState } from 'react';
import { MdChevronRight } from 'react-icons/md';
import { Link } from 'react-router-dom';
import classes from './NavbarLinksGroup.module.scss';

interface LinksGroupProps {
  label: string;
  initiallyOpened?: boolean;
  links?: { label: string; link: string }[];
  link?: string;
}

export default function LinksGroup({ label, initiallyOpened, links, link }: LinksGroupProps) {
  const hasLinks = Array.isArray(links);
  const [opened, setOpened] = useState(initiallyOpened || false);

  if (!hasLinks && link) {
    const isActive = location.pathname.startsWith(link);

    return (
      <Link
        to={link}
        className={`${classes.control} ${isActive ? classes.active : ''}`}
        style={{ textDecoration: 'none' }}>
        <Group
          justify='space-between'
          gap={0}>
          <Box style={{ display: 'flex', alignItems: 'center' }}>
            <Box ml='md'>{label}</Box>
          </Box>
        </Group>
      </Link>
    );
  }

  const items = (hasLinks ? links : []).map((linkItem) => {
    const isActive = location.pathname.startsWith(linkItem.link);
    
    return (
      <Link
        to={linkItem.link}
        className={`${classes.link} ${isActive ? classes.activeLink : ''}`}
        key={linkItem.label}
      >
        {linkItem.label}
      </Link>
    );
  });

  return (
    <>
      <UnstyledButton
        onClick={() => setOpened((o) => !o)}
        className={classes.control}>
        <Group
          justify='space-between'
          gap={0}>
          <Box>{label}</Box>
          {hasLinks && (
            <MdChevronRight
              className={classes.chevron}
              size={16}
              style={{ transform: opened ? 'rotate(-90deg)' : 'none' }}
            />
          )}
        </Group>
      </UnstyledButton>
      {hasLinks ? <Collapse in={opened}>{items}</Collapse> : null}
    </>
  );
}
