import {
  Box,
  Text,
  Button,
  Group,
  Stack,
  Container,
  ThemeIcon,
  SimpleGrid,
  Paper,
  Badge,
} from '@mantine/core';
import { useGoogleLogin } from '@react-oauth/google';
import { GoogleLogin } from '@react-oauth/google';
import {
  IconLeaf,
  IconBolt,
  IconMapPin,
  IconUsers,
  IconBrandGoogle,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { notifications } from '@mantine/notifications';

const features = [
  {
    icon: IconUsers,
    title: 'Smart Volunteer Matching',
    desc: 'Automatically connect donors with nearby volunteers for faster pickups.',
    color: 'green',
  },
  {
    icon: IconBolt,
    title: 'Urgency Priority Detection',
    desc: 'Perishable food gets flagged for immediate action before it goes to waste.',
    color: 'orange',
  },
  {
    icon: IconMapPin,
    title: 'Real-Time Donation Tracking',
    desc: 'Follow your donation from pickup to delivery with live status updates.',
    color: 'blue',
  },
];

const Home = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await api.post('/api/auth/google', {
        credential: credentialResponse.credential,
      });
      const { token, user } = res.data;
      login(token, user);

      if (user.isAdmin) {
        navigate("/admin");
      } else if (!user.activeRole) {
        navigate('/select-role');
      
      } else if (user.activeRole === "donor") {
        navigate('/donor');
      } else if (user.activeRole === "volunteer") {
        navigate('/volunteer');
      }
    } catch (err) {
      notifications.show({
        title: 'Authentication failed',
        message: err.response?.data?.message || 'Please try again.',
        color: 'red',
      });
    }
  };

  return (
    <Box style={{ minHeight: '100vh', background: '#fafaf9' }}>
      {/* Navbar */}
      <Box
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e8e8e8',
        }}
      >
        <Container size="lg">
          <Group justify="space-between" h={64} align="center">
            <Group gap={8}>
              <IconLeaf size={24} color="var(--mantine-color-green-6)" />
              <Text fw={900} size="lg" c="green.7" style={{ letterSpacing: '-0.5px' }}>
                FoodBridge
              </Text>
            </Group>
            <Group gap="lg" visibleFrom="sm">
              <Text
                size="sm"
                c="dimmed"
                fw={500}
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Features
              </Text>
              <Text size="sm" c="dimmed" fw={500} style={{ cursor: 'pointer' }}>
                About
              </Text>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Hero */}
      <Container size="lg" py={80}>
        <Stack align="center" gap="lg" style={{ textAlign: 'center' }}>
          <Badge color="green" variant="light" size="lg" radius="xl">
            🌱 Fighting Food Waste Together
          </Badge>
          <Text
            size="4rem"
            fw={900}
            style={{
              lineHeight: 1.1,
              letterSpacing: '-2px',
              background: 'linear-gradient(135deg, #2d6a4f 0%, #40916c 50%, #52b788 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Redistribute Food Faster
          </Text>
          <Text size="xl" c="dimmed" maw={560}>
            Connect donors, volunteers, and communities to reduce food waste and feed those in need.
          </Text>

          {/* Google Login */}
          <Box mt="md">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                notifications.show({
                  title: 'Sign in failed',
                  message: 'Unable to sign in with Google. Please try again.',
                  color: 'red',
                });
              }}
              text="signin_with"
              shape="pill"
              size="large"
              theme="outline"
            />
          </Box>

          <Text size="xs" c="dimmed">
            No account needed · Free to use · Join 1,000+ changemakers
          </Text>
        </Stack>
      </Container>

      {/* Features */}
      <Box
        id="features"
        py={80}
        style={{ background: 'white', borderTop: '1px solid #f0f0f0' }}
      >
        <Container size="lg">
          <Stack align="center" mb={48} gap="xs">
            <Text size="2rem" fw={900} style={{ letterSpacing: '-1px' }} ta="center">
              Built for Impact
            </Text>
            <Text c="dimmed" ta="center" maw={480}>
              Every feature designed to make food redistribution faster, easier, and more efficient.
            </Text>
          </Stack>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Paper key={f.title} withBorder p="xl" radius="lg">
                  <Stack gap="md">
                    <ThemeIcon size={48} radius="lg" color={f.color} variant="light">
                      <Icon size={24} />
                    </ThemeIcon>
                    <Box>
                      <Text fw={700} mb={6}>
                        {f.title}
                      </Text>
                      <Text size="sm" c="dimmed" lh={1.6}>
                        {f.desc}
                      </Text>
                    </Box>
                  </Stack>
                </Paper>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Footer */}
      <Box py={32} style={{ borderTop: '1px solid #f0f0f0' }}>
        <Container size="lg">
          <Group justify="space-between" align="center">
            <Group gap={6}>
              <IconLeaf size={16} color="var(--mantine-color-green-6)" />
              <Text size="sm" c="dimmed" fw={600}>
                FoodBridge
              </Text>
            </Group>
            <Text size="xs" c="dimmed">
              © 2024 FoodBridge · Reducing food waste, one donation at a time.
            </Text>
          </Group>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
