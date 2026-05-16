import { Stack, Title, Text, SimpleGrid, Button, Group, Box, SegmentedControl } from '@mantine/core';
import { IconArrowLeft, IconPlus } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DonationCard from '../components/DonationCard';
import api from '../api/axios';

const Donations = () => {
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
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
    fetchDonations();
  }, []);

  const filtered =
    filter === 'all' ? donations : donations.filter((d) => d.status === filter);

  return (
    <Stack gap="xl">
      <Group>
        <Button
          variant="subtle"
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => navigate('/donor')}
          color="gray"
        >
          Back
        </Button>
      </Group>

      <Group justify="space-between" align="center">
        <Box>
          <Title order={2}>My Donations</Title>
          <Text c="dimmed">{donations.length} total donations</Text>
        </Box>
        <Button
          color="green"
          leftSection={<IconPlus size={16} />}
          onClick={() => navigate('/donor/create')}
        >
          New Donation
        </Button>
      </Group>

      <SegmentedControl
        value={filter}
        onChange={setFilter}
        data={[
          { label: 'All', value: 'all' },
          { label: 'Pending', value: 'pending' },
          { label: 'Accepted', value: 'accepted' },
          { label: 'Completed', value: 'completed' },
        ]}
      />

      {loading ? (
        <Text c="dimmed">Loading...</Text>
      ) : filtered.length === 0 ? (
        <Box
          p="xl"
          style={{
            border: '2px dashed var(--mantine-color-gray-3)',
            borderRadius: 12,
            textAlign: 'center',
          }}
        >
          <Text c="dimmed">No donations found for this filter.</Text>
        </Box>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          {filtered.map((d) => (
            <DonationCard key={d._id} donation={d} userRole="donor" />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
};

export default Donations;
