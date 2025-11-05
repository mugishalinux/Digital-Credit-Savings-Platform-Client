import "./profile.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { toast } from "react-toastify";
import {
    Card,
    CardContent,
    Typography,
    Box,
    Chip,
    Divider,
    Grid,
    CircularProgress,
    Avatar,
    Button,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import EditIcon from "@mui/icons-material/Edit";
import { format } from "date-fns";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL_AUTH || "http://localhost:7071";

const Profile = () => {
    const authHeader = useAuthHeader();
    const auth = useAuthUser();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${API_BASE_URL}/api/v1/users/user-details/${auth?.userId}`,
                {
                    headers: { Authorization: authHeader },
                }
            );
            setProfile(response.data.data);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch profile"
            );
            console.error("Fetch profile error:", error);
        } finally {
            setLoading(false);
        }
    };

    const getRoleColor = (role) => {
        switch (role?.toLowerCase()) {
            case "admin":
                return {
                    backgroundColor: "rgba(28, 174, 79, 0.1)",
                    color: "rgb(28, 174, 79)",
                };
            case "customer":
                return {
                    backgroundColor: "rgba(33, 150, 243, 0.1)",
                    color: "#2196f3",
                };
            case "cashier":
                return {
                    backgroundColor: "rgba(255, 152, 0, 0.1)",
                    color: "#ff9800",
                };
            default:
                return {
                    backgroundColor: "rgba(128, 128, 128, 0.1)",
                    color: "gray",
                };
        }
    };

    const getRoleIcon = (role) => {
        switch (role?.toLowerCase()) {
            case "admin":
                return <AdminPanelSettingsIcon />;
            case "customer":
                return <PersonIcon />;
            case "cashier":
                return <BadgeIcon />;
            default:
                return <PersonIcon />;
        }
    };

    if (loading) {
        return (
            <div className="profile">
                <Sidebar />
                <div className="profileContainer">
                    <Navbar />
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        minHeight="400px"
                    >
                        <CircularProgress sx={{ color: "rgb(28, 174, 79)" }} />
                    </Box>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="profile">
                <Sidebar />
                <div className="profileContainer">
                    <Navbar />
                    <Box p={4} textAlign="center">
                        <Typography variant="h5" color="error">
                            Profile not found
                        </Typography>
                    </Box>
                </div>
            </div>
        );
    }

    return (
        <div className="profile">
            <Sidebar />
            <div className="profileContainer">
                <Navbar />
                <div className="content">
                    {/* Profile Header Card */}
                    <Card className="header-card" sx={{ mb: 3 }}>
                        <CardContent>
                            <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                flexWrap="wrap"
                            >
                                <Box display="flex" alignItems="center" gap={3}>
                                    <Avatar
                                        sx={{
                                            width: 100,
                                            height: 100,
                                            backgroundColor: "rgb(28, 174, 79)",
                                            fontSize: 40,
                                            fontWeight: 700,
                                        }}
                                    >
                                        {profile.names?.charAt(0)?.toUpperCase() || "U"}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h4" fontWeight={700}>
                                            {profile.names}
                                        </Typography>
                                        <Typography variant="body1" color="textSecondary" mb={1}>
                                            @{profile.username}
                                        </Typography>
                                        <Box display="flex" alignItems="center" gap={1}>
                                            {getRoleIcon(profile.role)}
                                            <Chip
                                                label={profile.role?.toUpperCase()}
                                                size="small"
                                                sx={{
                                                    ...getRoleColor(profile.role),
                                                    fontWeight: 600,
                                                    fontSize: 12,
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                                <Button
                                    variant="outlined"
                                    startIcon={<EditIcon />}
                                    sx={{
                                        borderColor: "rgb(28, 174, 79)",
                                        color: "rgb(28, 174, 79)",
                                        "&:hover": {
                                            borderColor: "rgb(24, 150, 68)",
                                            backgroundColor: "rgba(28, 174, 79, 0.1)",
                                        },
                                    }}
                                >
                                    Edit Profile
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>

                    <Grid container spacing={3}>
                        {/* Personal Information */}
                        <Grid item xs={12} md={6}>
                            <Card className="info-card">
                                <CardContent>
                                    <Typography
                                        variant="h6"
                                        fontWeight={600}
                                        mb={2}
                                        color="rgb(28, 174, 79)"
                                    >
                                        <PersonIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                                        Personal Information
                                    </Typography>
                                    <Divider sx={{ mb: 2 }} />

                                    <Box className="info-row">
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <PersonIcon sx={{ fontSize: 20, color: "gray" }} />
                                            <Typography className="label">Full Name:</Typography>
                                        </Box>
                                        <Typography className="value">{profile.names}</Typography>
                                    </Box>

                                    <Box className="info-row">
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <BadgeIcon sx={{ fontSize: 20, color: "gray" }} />
                                            <Typography className="label">Username:</Typography>
                                        </Box>
                                        <Typography className="value">
                                            @{profile.username}
                                        </Typography>
                                    </Box>

                                    <Box className="info-row">
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <EmailIcon sx={{ fontSize: 20, color: "gray" }} />
                                            <Typography className="label">Email:</Typography>
                                        </Box>
                                        <Typography className="value">{profile.email}</Typography>
                                    </Box>

                                    <Box className="info-row">
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <PhoneIcon sx={{ fontSize: 20, color: "gray" }} />
                                            <Typography className="label">Phone Number:</Typography>
                                        </Box>
                                        <Typography className="value">
                                            {profile.phoneNumber}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>


                    </Grid>
                </div>
            </div>
        </div>
    );
};

export default Profile;