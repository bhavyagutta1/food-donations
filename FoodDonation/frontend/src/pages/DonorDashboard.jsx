import { Stack, Title, Text, SimpleGrid, Group, Button, Box } from '@mantine/core';
import { IconLeaf, IconPlus, IconPackage, IconCheck, IconClock } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import DonationCard from '../components/DonationCard';
import api from '../api/axios';

const DonorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      const res = await api.get('/api/donations');
      setDonations(res.data.donations || []);
    } catch (err) {
      console.error('Error fetching donations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const pending = donations.filter((d) => d.status === 'pending').length;
  const completed = donations.filter((d) => d.status === 'completed').length;

  return (
    <Stack gap="xl">
      {/* Header */}
      <Box
        p="xl"
        style={{
          background: 'linear-gradient(135deg, #d8f3dc 0%, #b7e4c7 100%)',
          borderRadius: 16,
        }}
      >
        <Group justify="space-between" align="center" wrap="wrap" gap="md">
          <Box>
            <Group gap={8} mb={4}>
              <IconLeaf size={20} color="var(--mantine-color-green-7)" />
              <Text size="sm" c="green.7" fw={600}>
                Donor Dashboard
              </Text>
            </Group>
            <Title order={2} style={{ letterSpacing: '-0.5px' }}>
              Welcome back, {user?.name?.split(' ')[0]}! 👋
            </Title>
            <Text c="dimmed" mt={4}>
              Track and manage your food donations.
            </Text>
          </Box>
          <Button
            leftSection={<IconPlus size={16} />}
            color="green"
            size="md"
            radius="xl"
            onClick={() => navigate('/donor/create')}
          >
            New Donation
          </Button>
        </Group>
      </Box>

      {/* Stats */}
      <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="md">
        <StatsCard title="Total Donations" value={donations.length} icon={IconPackage} color="green" />
        <StatsCard title="Pending Pickup" value={pending} icon={IconClock} color="yellow" />
        <StatsCard title="Completed" value={completed} icon={IconCheck} color="teal" />
      </SimpleGrid>

      {/* Donations */}
      <Box>
        <Group justify="space-between" mb="md">
          <Title order={4}>My Donations</Title>
          {donations.length > 0 && (
            <Button
              variant="subtle"
              size="xs"
              color="green"
              onClick={() => navigate('/donor/donations')}
            >
              View all
            </Button>
          )}
        </Group>

        {loading ? (
          <Text c="dimmed">Loading donations...</Text>
        ) : donations.length === 0 ? (
          <Box
            p="xl"
            style={{
              border: '2px dashed var(--mantine-color-gray-3)',
              borderRadius: 12,
              textAlign: 'center',
            }}
          >
            <IconPackage size={40} color="var(--mantine-color-gray-4)" style={{ margin: '0 auto 12px' }} />
            <Text fw={600} mb={4}>No donations yet</Text>
            <Text size="sm" c="dimmed" mb="md">
              Create your first donation and help someone in need.
            </Text>
            <Button color="green" leftSection={<IconPlus size={14} />} onClick={() => navigate('/donor/create')}>
              Create Donation
            </Button>
          </Box>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            {donations.slice(0, 4).map((d) => (
              <DonationCard key={d._id} donation={d} userRole="donor" />
            ))}
          </SimpleGrid>
        )}
      </Box>
    </Stack>
  );
};

export default DonorDashboard;
