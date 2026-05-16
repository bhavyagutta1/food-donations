import {
  Container,
  Title,
  Text,
  SimpleGrid,
  Stack,
  Box,
  Center,
  Loader,
  Group,
  Badge,
} from '@mantine/core';
import { IconLeaf, IconHeart } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { notifications } from '@mantine/notifications';
import { useAuth } from '../context/AuthContext';
import RoleCard from '../components/RoleCard';

const SelectRole = () => {
  const { user, switchRole, loading } = useAuth();
  const navigate = useNavigate();
  const [selecting, setSelecting] = useState(null);

  if (loading) {
    return (
      <Center h="100vh">
        <Loader color="green" />
      </Center>
    );
  }

  const isReturning = user?.roles?.length > 0;

  const handleSelect = async (role) => {
    setSelecting(role);
    try {
      await switchRole(role);
      notifications.show({
        title: role === 'donor' ? '🌿 Donor mode' : '💙 Volunteer mode',
        message: `You're now acting as a ${role}.`,
        color: role === 'donor' ? 'green' : 'blue',
      });
      navigate(role === 'donor' ? '/donor' : '/volunteer');
    } catch (err) {
      notifications.show({
        title: 'Error',
        message: err.response?.data?.message || 'Failed to select role',
        color: 'red',
      });
    } finally {
      setSelecting(null);
    }
  };

  return (
    <Box
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container size="sm" py={80}>
        <Stack align="center" mb={48} gap="sm">
          <Box
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'var(--mantine-color-green-1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconLeaf size={28} color="var(--mantine-color-green-6)" />
          </Box>

          {isReturning ? (
            <>
              <Title order={1} ta="center" style={{ letterSpacing: '-1px' }}>
                Welcome back, {user?.name?.split(' ')[0]}!
              </Title>
              <Text c="dimmed" ta="center" maw={420}>
                How would you like to continue today?
              </Text>
              {user?.roles?.length > 1 && (
                <Group gap="xs">
                  <Text size="xs" c="dimmed">Previous roles:</Text>
                  {user.roles.map((r) => (
                    <Badge key={r} size="xs" variant="light" color={r === 'donor' ? 'green' : 'blue'}>
                      {r}
                    </Badge>
                  ))}
                </Group>
              )}
            </>
          ) : (
            <>
              <Title order={1} ta="center" style={{ letterSpacing: '-1px' }}>
                How will you help?
              </Title>
              <Text c="dimmed" ta="center" maw={420}>
                Choose how you'd like to participate today. You can switch roles anytime.
              </Text>
            </>
          )}
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
          <RoleCard
            title="Donor"
            description="Share surplus food with those in need. Post donations and let volunteers handle pickup and delivery."
            icon={IconLeaf}
            color="green"
            loading={selecting === 'donor'}
            onSelect={() => handleSelect('donor')}
          />
          <RoleCard
            title="Volunteer"
            description="Pick up food from donors and deliver to those in need. Make a hands-on difference in your community."
            icon={IconHeart}
            color="blue"
            loading={selecting === 'volunteer'}
            onSelect={() => handleSelect('volunteer')}
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default SelectRole;
