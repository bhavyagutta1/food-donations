import { Group, Text, Avatar, Menu, ActionIcon, Box, Badge, Divider } from '@mantine/core';
import {
  IconLeaf,
  IconLogout,
  IconUser,
  IconChevronDown,
  IconHeart,
  IconArrowsLeftRight,
} from '@tabler/icons-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';
import { useState } from 'react';

const ROLE_COLORS = { donor: 'green', volunteer: 'blue', admin: 'red' };
const ROLE_ICONS = { donor: IconLeaf, volunteer: IconHeart };

const Navbar = ({ burger }) => {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [switching, setSwitching] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSwitchRole = async (newRole) => {
    if (newRole === user?.activeRole || switching) return;
    setSwitching(true);
    try {
      await switchRole(newRole);
      notifications.show({
        title: newRole === 'donor' ? '🌿 Switched to Donor' : '💙 Switched to Volunteer',
        message: `You are now acting as a ${newRole}.`,
        color: newRole === 'donor' ? 'green' : 'blue',
      });
      navigate(newRole === 'donor' ? '/donor' : '/volunteer');
    } catch {
      notifications.show({ title: 'Error', message: 'Failed to switch role', color: 'red' });
    } finally {
      setSwitching(false);
    }
  };

  const activeRole = user?.activeRole;
  const roleColor = activeRole ? ROLE_COLORS[activeRole] : 'gray';
  const otherRole = activeRole === 'donor' ? 'volunteer' : activeRole === 'volunteer' ? 'donor' : null;

  return (
    <Box
      style={{
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        borderBottom: '1px solid var(--mantine-color-gray-2)',
        background: 'white',
      }}
    >
      <Group gap="sm">
        {burger}
        <Group gap={6} style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <IconLeaf size={22} color="var(--mantine-color-green-6)" />
          <Text fw={800} size="lg" c="green.7">
            FoodBridge
          </Text>
        </Group>
      </Group>

      {user && (
        <Menu shadow="md" width={220}>
          <Menu.Target>
            <Group gap="xs" style={{ cursor: 'pointer' }}>
              <Avatar
                src={user.picture}
                size={34}
                radius="xl"
                color={roleColor}
                alt={user.name}
              >
                {user.name?.charAt(0)}
              </Avatar>
              <Box visibleFrom="sm">
                <Text size="sm" fw={600} lineClamp={1}>
                  {user.name}
                </Text>
                <Group gap={4}>
                  <Text size="xs" c={`${roleColor}.6`} tt="capitalize">
                    {activeRole || 'No role'}
                  </Text>
                  {activeRole && !user.isAdmin && (
                    <Badge size="xs" variant="dot" color={roleColor}>
                      active
                    </Badge>
                  )}
                </Group>
              </Box>
              <IconChevronDown size={14} />
            </Group>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Label>Account</Menu.Label>
            <Menu.Item leftSection={<IconUser size={14} />} disabled>
              {user.email}
            </Menu.Item>

            {/* Role switcher — only for non-admin users */}
            {!user.isAdmin && (
              <>
                <Menu.Divider />
                <Menu.Label>Switch Role</Menu.Label>
                <Menu.Item
                  leftSection={<IconLeaf size={14} />}
                  color={activeRole === 'donor' ? 'green' : undefined}
                  fw={activeRole === 'donor' ? 700 : 400}
                  onClick={() => handleSwitchRole('donor')}
                  disabled={switching}
                >
                  {activeRole === 'donor' ? '✓ Donor (current)' : 'Continue as Donor'}
                </Menu.Item>
                <Menu.Item
                  leftSection={<IconHeart size={14} />}
                  color={activeRole === 'volunteer' ? 'blue' : undefined}
                  fw={activeRole === 'volunteer' ? 700 : 400}
                  onClick={() => handleSwitchRole('volunteer')}
                  disabled={switching}
                >
                  {activeRole === 'volunteer' ? '✓ Volunteer (current)' : 'Continue as Volunteer'}
                </Menu.Item>
              </>
            )}

            <Menu.Divider />
            <Menu.Item
              leftSection={<IconLogout size={14} />}
              color="red"
              onClick={handleLogout}
            >
              Sign out
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      )}
    </Box>
  );
};

export default Navbar;
