import { Stack, NavLink, Box, Text, Divider, Group, Badge } from '@mantine/core';
import {
  IconLayoutDashboard,
  IconPlus,
  IconList,
  IconUsers,
  IconChartBar,
  IconLeaf,
  IconHeart,
  IconShield,
  IconPackage,
  IconTruck,
} from '@tabler/icons-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_COLORS = { donor: 'green', volunteer: 'blue', admin: 'red' };

const donorLinks = [
  { label: 'Dashboard', icon: IconLayoutDashboard, to: '/donor' },
  { label: 'Create Donation', icon: IconPlus, to: '/donor/create' },
  { label: 'My Donations', icon: IconList, to: '/donor/donations' },
];

const volunteerLinks = [
  { label: 'Dashboard', icon: IconLayoutDashboard, to: '/volunteer' },
  { label: 'Available Donations', icon: IconPackage, to: '/volunteer/donations' },
];

const adminLinks = [
  { label: 'Dashboard', icon: IconLayoutDashboard, to: '/admin' },
  { label: 'Users', icon: IconUsers, to: '/admin/users' },
  { label: 'All Donations', icon: IconList, to: '/admin/donations' },
  { label: 'Statistics', icon: IconChartBar, to: '/admin/stats' },
];

const roleIcons = { donor: IconLeaf, volunteer: IconHeart, admin: IconShield };

const Sidebar = ({ onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = user?.isAdmin ? 'admin' : user?.activeRole;
  const color = ROLE_COLORS[role] || 'gray';
  const RoleIcon = roleIcons[role] || IconShield;

  const links =
    role === 'donor' ? donorLinks : role === 'volunteer' ? volunteerLinks : adminLinks;

  const handleNav = (to) => {
    navigate(to);
    if (onClose) onClose();
  };

  return (
    <Box style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box p="md" pb="sm">
        <Group gap="xs">
          <Box
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: `var(--mantine-color-${color}-1)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RoleIcon size={18} color={`var(--mantine-color-${color}-6)`} />
          </Box>
          <Box>
            <Group gap={4}>
              <Text size="sm" fw={700} tt="capitalize">
                {role} Panel
              </Text>
              {!user?.isAdmin && (
                <Badge size="xs" variant="dot" color={color}>
                  active
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed">
              {user?.name}
            </Text>
          </Box>
        </Group>
      </Box>

      <Divider />

      <Stack gap={4} p="sm" style={{ flex: 1 }}>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <NavLink
              key={link.to}
              label={link.label}
              leftSection={<Icon size={16} />}
              active={isActive}
              color={color}
              onClick={() => handleNav(link.to)}
              styles={{ root: { borderRadius: 8 } }}
            />
          );
        })}
      </Stack>
    </Box>
  );
};

export default Sidebar;
