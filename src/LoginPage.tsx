import {
  Paper,
  TextInput,
  PasswordInput,
  Button,
  Title,
  Text,
  Container,
  Group,
  Anchor,
  Stack,
  rem,
  Box,
} from '@mantine/core';
import { IconFlame, IconUser, IconLock } from '@tabler/icons-react';
import { useState } from 'react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)',
        padding: '1rem',
      }}
    >
      <Container size={460} my={40}>
        <Paper
          withBorder
          shadow="xl"
          p={40}
          radius="lg"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
          }}
        >
          <Stack gap="lg">
            {/* Logo and Company Name */}
            <Group justify="center" gap="xs">
              <IconFlame
                size={48}
                color="#ff6b35"
                stroke={2.5}
                style={{ filter: 'drop-shadow(0 2px 4px rgba(255, 107, 53, 0.3))' }}
              />
            </Group>

            <Stack gap={4} align="center">
              <Title
                order={1}
                style={{
                  fontSize: rem(32),
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #ff6b35 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textAlign: 'center',
                }}
              >
                Era Gas
              </Title>
              <Text c="dimmed" size="sm" ta="center" fw={500}>
                Energy Solutions Platform
              </Text>
            </Stack>

            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <TextInput
                  label="Email Address"
                  placeholder="your@email.com"
                  size="md"
                  required
                  leftSection={<IconUser size={18} />}
                  value={email}
                  onChange={(e) => setEmail(e.currentTarget.value)}
                  styles={{
                    input: {
                      '&:focus': {
                        borderColor: '#2a5298',
                      },
                    },
                  }}
                />

                <PasswordInput
                  label="Password"
                  placeholder="Enter your password"
                  size="md"
                  required
                  leftSection={<IconLock size={18} />}
                  value={password}
                  onChange={(e) => setPassword(e.currentTarget.value)}
                  styles={{
                    input: {
                      '&:focus': {
                        borderColor: '#2a5298',
                      },
                    },
                  }}
                />

                <Group justify="space-between" mt="xs">
                  <Anchor
                    component="button"
                    type="button"
                    c="#2a5298"
                    size="sm"
                    style={{ fontWeight: 500 }}
                  >
                    Forgot password?
                  </Anchor>
                </Group>

                <Button
                  type="submit"
                  fullWidth
                  size="md"
                  mt="md"
                  radius="md"
                  style={{
                    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                    transition: 'all 0.3s ease',
                  }}
                  styles={{
                    root: {
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 16px rgba(30, 60, 114, 0.3)',
                      },
                    },
                  }}
                >
                  Sign In
                </Button>
              </Stack>
            </form>

            <Text c="dimmed" size="sm" ta="center" mt="md">
              Don't have an account?{' '}
              <Anchor
                component="button"
                type="button"
                c="#2a5298"
                fw={600}
              >
                Contact Administrator
              </Anchor>
            </Text>
          </Stack>
        </Paper>

        <Text c="white" size="xs" ta="center" mt="xl" style={{ opacity: 0.8 }}>
          &copy; 2024 Era Gas. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
}
