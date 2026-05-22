import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Form } from '../components/FormElements';
import { Button, Card } from '../components/UI';
import { Header, Logo, Tagline, ContainerSm } from '../components/Layout';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Add your login API call here
      // const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      // localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <ContainerSm>
        <Header>
          <Logo />
          <Tagline>Test your knowledge, earn certificates</Tagline>
        </Header>

        <Card>
          <div className="card-header">
            <h2>Welcome back</h2>
          </div>

          <Form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
            />

            <Button 
              type="submit" 
              variant="primary" 
              block 
              loading={loading}
              disabled={loading}
              className="mt-4"
            >
              Sign In →
            </Button>
          </Form>

          <div className="text-center mt-4">
            <p className="text-muted">
              Don't have an account? {' '}
              <a href="/register" className="text-purple">Register</a>
            </p>
          </div>
        </Card>
      </ContainerSm>
    </div>
  );
}
