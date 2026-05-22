import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, OTPInput, Form } from '../components/FormElements';
import { Button, Card, Alert } from '../components/UI';
import { Header, Logo, Tagline, ContainerSm } from '../components/Layout';

export default function VerifyOtp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOtpChange = (value) => {
    setOtp(value);
    setError('');
  };

  const handleOtpComplete = async (value) => {
    setLoading(true);
    try {
      // Add your OTP verification API call here
      // const response = await axios.post('http://localhost:5000/api/auth/verify-otp', { otp: value });
      navigate('/dashboard');
    } catch (error) {
      setError('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleOtpComplete(otp);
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
            <h2>Verify OTP</h2>
            <p className="card-subtitle">Enter the 6-digit code sent to your email</p>
          </div>

          {error && (
            <Alert type="error" title="Verification Failed">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label">Enter OTP</label>
              <OTPInput
                length={6}
                value={otp}
                onChange={handleOtpChange}
                onComplete={handleOtpComplete}
              />
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              block 
              loading={loading}
              disabled={loading || otp.length !== 6}
              className="mt-4"
            >
              Verify & Continue
            </Button>
          </Form>

          <div className="text-center mt-4">
            <p className="text-muted text-sm">
              Didn't receive the code? {' '}
              <Button variant="text" className="p-0">Resend</Button>
            </p>
          </div>
        </Card>
      </ContainerSm>
    </div>
  );
}
