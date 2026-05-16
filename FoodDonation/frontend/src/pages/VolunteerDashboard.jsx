import { Stack, Title, Text, SimpleGrid, Group, Box, Tabs } from '@mantine/core';
import {
  IconHeart,
  IconPackage,
  IconCheck,
  IconClock,
  IconTrophy,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { notifications } from '@mantine/notifications';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import DonationCard from '../components/DonationCard';
import api from '../api/axios';

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      const res = await api.get('/api/donations');
      setDonations(res.data.donations || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleAccept = async (id) => {
    try {
      await api.put(`/api/donations/${id}/accept`);
      notifications.show({ title: 'Accepted!', message: 'You have accepted this donation request.', color: 'blue' });
      fetchDonations();
    } catch (err) {
      notifications.show({ title: 'Error', message: err.response?.data?.message || 'Failed to accept', color: 'red' });
    }
  };

  const handleComplete = async (id) => {
    try {
      await api.put(`/api/donations/${id}/complete`);
      notifications.show({ title: 'Completed!', message: 'Great job! Delivery marked as complete.', color: 'green' });
      fetchDonations();
    } catch (err) {
      notifications.show({ title: 'Error', message: err.response?.data?.message || 'Failed to complete', color: 'red' });
    }
  };

  const available = donations.filter((d) => d.status === 'pending');
  const myAccepted = donations.filter(
    (d) => d.status === 'accepted' && d.acceptedBy?._id === user?._id
  );
  const myCompleted = donations.filter(
    (d) => d.status === 'completed' && d.acceptedBy?._id === user?._id
  );

  return (
    <Stack gap="xl">
      {/* Header */}
      <Box
        p="xl"
        style={{
          background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
          borderRadius: 16,
        }}
      >
        <Group justify="space-between" align="center" wrap="wrap" gap="md">
          <Box>
            <Group gap={8} mb={4}>
              <IconHeart size={20} color="var(--mantine-color-blue-7)" />
              <Text size="sm" c="blue.7" fw={600}>
                Volunteer Dashboard
              </Text>
            </Group>
            <Title order={2} style={{ letterSpacing: '-0.5px' }}>
              Welcome, {user?.name?.split(' ')[0]}! 💙
            </Title>
            <Text c="dimmed" mt={4}>
              Help pickup and deliver donations in your area.
            </Text>
          </Box>
          <Box ta="right">
            <Text size="2rem" fw={900} c="blue.7">
              {user?.completedDeliveries || myCompleted.length}
            </Text>
            <Group gap={4} justify="flex-end">
              <IconTrophy size={14} color="var(--mantine-color-blue-6)" />
              <Text size="xs" c="dimmed">Deliveries completed</Text>
            </Group>
          </Box>
        </Group>
      </Box>

      {/* Stats */}
      <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="md">
        <StatsCard title="Available Now" value={available.length} icon={IconPackage} color="blue" />
        <StatsCard title="In Progress" value={myAccepted.length} icon={IconClock} color="orange" />
        <StatsCard title="Completed" value={user?.completedDeliveries || myCompleted.length} icon={IconCheck} color="teal" />
      </SimpleGrid>

      {/* Tabs */}
      <Tabs defaultValue="available" color="blue">
        <Tabs.List>
          <Tabs.Tab value="available" leftSection={<IconPackage size={14} />}>
            Available ({available.length})
          </Tabs.Tab>
          <Tabs.Tab value="accepted" leftSection={<IconClock size={14} />}>
            My Active ({myAccepted.length})
          </Tabs.Tab>
          <Tabs.Tab value="completed" leftSection={<IconCheck size={14} />}>
            Completed ({myCompleted.length})
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="available" pt="lg">
          {loading ? (
            <Text c="dimmed">Loading...</Text>
          ) : available.length === 0 ? (
            <Box p="xl" style={{ border: '2px dashed var(--mantine-color-gray-3)', borderRadius: 12, textAlign: 'center' }}>
              <Text c="dimmed">No available donations right now. Check back soon!</Text>
            </Box>
          ) : (
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {available.map((d) => (
                <DonationCard key={d._id} donation={d} userRole="volunteer" onAccept={handleAccept} />
              ))}
            </SimpleGrid>
          )}
        </Tabs.Panel>

        <Tabs.Panel value="accepted" pt="lg">
          {myAccepted.length === 0 ? (
            <Box p="xl" style={{ border: '2px dashed var(--mantine-color-gray-3)', borderRadius: 12, textAlign: 'center' }}>
              <Text c="dimmed">You have no active pickups.</Text>
            </Box>
          ) : (
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {myAccepted.map((d) => (
                <DonationCard key={d._id} donation={d} userRole="volunteer" onComplete={handleComplete} />
              ))}
            </SimpleGrid>
          )}
        </Tabs.Panel>

        <Tabs.Panel value="completed" pt="lg">
          {myCompleted.length === 0 ? (
            <Box p="xl" style={{ border: '2px dashed var(--mantine-color-gray-3)', borderRadius: 12, textAlign: 'center' }}>
              <Text c="dimmed">No completed deliveries yet. Start accepting donations!</Text>
            </Box>
          ) : (
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              {myCompleted.map((d) => (
                <DonationCard key={d._id} donation={d} userRole="volunteer" />
              ))}
            </SimpleGrid>
          )}
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
};

export default VolunteerDashboard;
