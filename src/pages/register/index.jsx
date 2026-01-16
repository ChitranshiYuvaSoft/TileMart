import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TrustSignals from '../login/components/TrustSignals';
import InputField from './components/InputField';
import { registerOwner } from 'redux/slice/authSlice';

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [userInfo, setUserInfo] = useState({
        email: "",
        address: "",
        password: "",
        confirmPassword: "",
        phoneNumber: ""
    });

    const [errors, setErrors] = useState({
        confirmPassword: ""
    });

    const { email, address, password, confirmPassword, phoneNumber } = userInfo;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUserInfo((prev) => ({
            ...prev,
            [name]: value
        }));

        if (name === 'password' || name === 'confirmPassword') {
            setErrors((prev) => ({
                ...prev,
                confirmPassword: ""
            }));
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setErrors((prev) => ({
                ...prev,
                confirmPassword: "Passwords do not match"
            }));
            return;
        }

        const payload = {
            email,
            address,
            password,
            phoneNumber,
        };

        try {
            await dispatch(registerOwner(payload)).unwrap();

            setUserInfo({
                email: "",
                address: "",
                password: "",
                confirmPassword: "",
                phoneNumber: ""
            });

            navigate('/');
        } catch (error) {
            console.error('Registration failed:', error);
            // Optionally set an error state here to show the user
        }
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 md:p-6 lg:p-8">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8 md:mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
                        <Icon
                            name="UserPlus"
                            size={36}
                            color="var(--color-primary)"
                        />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
                        Create Account
                    </h1>
                    <p className="text-sm md:text-base text-muted-foreground">
                        Register to manage your TileMart business
                    </p>
                </div>

                {/* Card */}
                <div className="bg-card rounded-xl border border-border elevation-3 p-6 md:p-8">
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Email */}
                        <InputField
                            label="Email Address"
                            type="email"
                            placeholder="Enter Email address"
                            required
                            name="email"
                            value={email}
                            onChange={handleChange}
                        />

                        {/* Phone Number */}
                        <InputField
                            label="Phone Number"
                            type="tel"
                            placeholder="Enter Phone Number"
                            required
                            name="phoneNumber"
                            value={phoneNumber}
                            onChange={handleChange}
                        />

                        {/* Address */}
                        <InputField
                            label="Address"
                            type="text"
                            placeholder="Surya Centre, Indore"
                            required
                            name="address"
                            value={address}
                            onChange={handleChange}
                        />

                        {/* Password */}
                        <InputField
                            label="Password"
                            type="password"
                            placeholder="Enter strong password"
                            required
                            name="password"
                            value={password}
                            onChange={handleChange}
                        />

                        {/* Confirm Password */}
                        <InputField
                            label="Confirm Password"
                            type="password"
                            placeholder="Confirm your password"
                            required
                            name="confirmPassword"
                            value={confirmPassword}
                            onChange={handleChange}
                            error={errors.confirmPassword}
                        />

                        {/* Submit */}
                        <Button
                            type="submit"
                            variant="default"
                            size="lg"
                            fullWidth
                            iconName="UserPlus"
                            iconPosition="right"
                        >
                            Register
                        </Button>
                    </form>

                    {/* Info */}
                    <div className="mt-6 flex items-start gap-2 p-3 bg-accent/10 rounded-lg border border-accent/20">
                        <Icon
                            name="Shield"
                            size={16}
                            className="text-accent mt-0.5"
                        />
                        <p className="text-xs md:text-sm text-card-foreground">
                            Your information is securely stored and never shared.
                        </p>
                    </div>
                </div>

                {/* Trust */}
                <TrustSignals />

                {/* Footer */}
                <div className="mt-6 text-center">
                    <p className="text-xs md:text-sm text-muted-foreground">
                        By registering, you agree to TileMart’s Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
