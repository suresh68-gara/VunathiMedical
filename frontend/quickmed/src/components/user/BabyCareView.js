// src/components/user/Babycare.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  FormHelperText,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  LinearProgress,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Collapse,
  Fab
} from '@mui/material';
import {
  Download as DownloadIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  ExpandMore as ExpandMoreIcon,
  CalendarToday as CalendarIcon,
  LocalHospital as HospitalIcon,
  Timeline as TimelineIcon,
  Assessment as AssessmentIcon,
  Vaccines as VaccinesIcon,
  ChildCare as ChildCareIcon,
  NotificationsActive as NotificationsIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  CloudUpload as CloudUploadIcon,
  Visibility as VisibilityIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';

// SVG Icons for Babycare
const BabyCareIcons = {
  Basic: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="#4CAF50"/>
      <path d="M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7ZM12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15Z" fill="#4CAF50"/>
    </svg>
  ),
  Premium: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#2196F3"/>
    </svg>
  ),
  Deluxe: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z" fill="#9C27B0"/>
    </svg>
  ),
  Diaper: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16 10H8C7.45 10 7 10.45 7 11V13C7 13.55 7.45 14 8 14H16C16.55 14 17 13.55 17 13V11C17 10.45 16.55 10 16 10Z" fill="#4CAF50"/>
    </svg>
  ),
  Bath: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 10H3V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V10ZM7 12C7.55 12 8 11.55 8 11C8 10.45 7.55 10 7 10C6.45 10 6 10.45 6 11C6 11.55 6.45 12 7 12ZM5 6H19V8H5V6Z" fill="#2196F3"/>
    </svg>
  ),
  Feeding: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6ZM18 8C18 5.79 16.21 4 14 4C13.24 4 12.55 4.29 12 4.77C11.45 4.29 10.76 4 10 4C7.79 4 6 5.79 6 8C6 10.21 7.79 12 10 12C10.76 12 11.45 11.71 12 11.23C12.55 11.71 13.24 12 14 12C16.21 12 18 10.21 18 8ZM4 18V20H20V18C20 15.34 16.67 14 12 14C7.33 14 4 15.34 4 18Z" fill="#FF9800"/>
    </svg>
  ),
  Doctor: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 16V8C10 6.9 10.9 6 12 6H20C21.1 6 22 6.9 22 8V16C22 17.1 21.1 18 20 18H12C10.9 18 10 17.1 10 16ZM13 8H19C19.55 8 20 8.45 20 9V10H12V9C12 8.45 12.45 8 13 8ZM16 13.5C15.17 13.5 14.5 12.83 14.5 12C14.5 11.17 15.17 10.5 16 10.5C16.83 10.5 17.5 11.17 17.5 12C17.5 12.83 16.83 13.5 16 13.5ZM4 6H8V8H4V12H8V14H4V18H8V20H4C2.9 20 2 19.1 2 18V8C2 6.9 2.9 6 4 6Z" fill="#9C27B0"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="#4CAF50"/>
    </svg>
  ),
  Caregiver: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.5 12C17.88 12 18.99 10.88 18.99 9.5C18.99 8.12 17.88 7 16.5 7C15.12 7 14 8.12 14 9.5C14 10.88 15.12 12 16.5 12ZM9 11C10.66 11 11.99 9.66 11.99 8C11.99 6.34 10.66 5 9 5C7.34 5 6 6.34 6 8C6 9.66 7.34 11 9 11ZM16.5 14C14.67 14 11 14.92 11 16.75V19H22V16.75C22 14.92 18.33 14 16.5 14ZM9 13C6.67 13 2 14.17 2 16.5V19H9V16.75C9 15.9 9.33 14.41 11.37 13.28C10.5 13.1 9.66 13 9 13Z" fill="#FF5722"/>
    </svg>
  ),
  Play: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 16.5L6 13.5V10.5L10 7.5V16.5ZM14.5 12L10.5 15V9L14.5 12Z" fill="#E91E63"/>
    </svg>
  ),
  Sleep: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM15.5 8C14.67 8 14 8.67 14 9.5C14 10.33 14.67 11 15.5 11C16.33 11 17 10.33 17 9.5C17 8.67 16.33 8 15.5 8ZM8.5 8C7.67 8 7 8.67 7 9.5C7 10.33 7.67 11 8.5 11C9.33 11 10 10.33 10 9.5C10 8.67 9.33 8 8.5 8ZM12 13.5C9.67 13.5 7.69 14.96 7.13 17H16.87C16.31 14.96 14.33 13.5 12 13.5Z" fill="#673AB7"/>
    </svg>
  ),
  Baby: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.5 11.5C15.67 11.5 15 10.83 15 10C15 9.17 15.67 8.5 16.5 8.5C17.33 8.5 18 9.17 18 10C18 10.83 17.33 11.5 16.5 11.5ZM7.5 11.5C6.67 11.5 6 10.83 6 10C6 9.17 6.67 8.5 7.5 8.5C8.33 8.5 9 9.17 9 10C9 10.83 8.33 11.5 7.5 11.5ZM12 17.5C9.67 17.5 7.69 16.04 7.13 14H16.87C16.31 16.04 14.33 17.5 12 17.5Z" fill="#00BCD4"/>
    </svg>
  )
};

// Razorpay script loader
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Babycare = ({ setActiveView, addNotification, colors, user }) => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [babyDetails, setBabyDetails] = useState({
    name: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    weight: '',
    height: '',
    allergies: '',
    specialNeeds: ''
  });
  const [parentDetails, setParentDetails] = useState({
    fatherName: user?.fullName?.split(' ')[0] || '',
    motherName: '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    emergencyContact: ''
  });
  const [caregiverPreferences, setCaregiverPreferences] = useState({
    preferredHours: '8',
    shiftPreference: 'day',
    specialRequirements: '',
    includeWeekends: false,
    includeHolidays: false
  });
  const [subscriptionDuration, setSubscriptionDuration] = useState('1');
  const [startDate, setStartDate] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [showPhoneConfirm, setShowPhoneConfirm] = useState(false);
  const [tempPhone, setTempPhone] = useState(user?.phone || '');
  const [phoneError, setPhoneError] = useState('');
  const [paymentPlan, setPaymentPlan] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [babyReports, setBabyReports] = useState([]);
  const [vaccinationSchedule, setVaccinationSchedule] = useState([]);
  const [growthMilestones, setGrowthMilestones] = useState([]);
  const [openReportDialog, setOpenReportDialog] = useState(false);
  const [newReport, setNewReport] = useState({
    type: 'checkup',
    date: '',
    doctorName: '',
    findings: '',
    weight: '',
    height: '',
    headCircumference: '',
    notes: '',
    file: null
  });

  // Initialize with sample data
  useEffect(() => {
    // Load sample reports
    const sampleReports = [
      {
        id: 1,
        type: 'vaccination',
        date: '2024-01-15',
        title: 'BCG Vaccine',
        doctor: 'Dr. Sharma',
        status: 'completed',
        description: 'BCG vaccination given'
      },
      {
        id: 2,
        type: 'checkup',
        date: '2024-01-20',
        title: 'Monthly Checkup',
        doctor: 'Dr. Patel',
        status: 'completed',
        description: 'Regular health checkup'
      },
      {
        id: 3,
        type: 'vaccination',
        date: '2024-02-15',
        title: 'Hepatitis B - Dose 2',
        doctor: 'Dr. Sharma',
        status: 'upcoming',
        description: 'Scheduled vaccination'
      }
    ];
    setBabyReports(sampleReports);

    // Load sample vaccination schedule
    const sampleVaccinations = [
      { id: 1, name: 'BCG', age: 'At Birth', dose: 'Single', status: 'completed', date: '2024-01-15' },
      { id: 2, name: 'Hepatitis B - 1', age: 'At Birth', dose: '1st', status: 'completed', date: '2024-01-15' },
      { id: 3, name: 'OPV - 0', age: 'At Birth', dose: '0', status: 'completed', date: '2024-01-15' },
      { id: 4, name: 'Hepatitis B - 2', age: '1 Month', dose: '2nd', status: 'upcoming', date: '2024-02-15' },
      { id: 5, name: 'OPV - 1', age: '6 Weeks', dose: '1st', status: 'pending', date: '2024-02-28' },
      { id: 6, name: 'Pentavalent - 1', age: '6 Weeks', dose: '1st', status: 'pending', date: '2024-02-28' },
      { id: 7, name: 'Rotavirus - 1', age: '6 Weeks', dose: '1st', status: 'pending', date: '2024-02-28' }
    ];
    setVaccinationSchedule(sampleVaccinations);

    // Load sample growth milestones
    const sampleMilestones = [
      { id: 1, age: '1 Month', milestone: 'Smiles spontaneously', status: 'achieved', date: '2024-01-30' },
      { id: 2, age: '2 Months', milestone: 'Holds head up', status: 'in-progress', date: '2024-02-15' },
      { id: 3, age: '3 Months', milestone: 'Reaches for objects', status: 'pending', date: '2024-03-15' },
      { id: 4, age: '4 Months', milestone: 'Rolls over', status: 'pending', date: '2024-04-15' },
      { id: 5, age: '6 Months', milestone: 'Sits without support', status: 'pending', date: '2024-06-15' }
    ];
    setGrowthMilestones(sampleMilestones);
  }, []);

  // Subscription plans data
  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: 4999,
      duration: 'month',
      features: [
        { icon: <BabyCareIcons.Diaper />, text: 'Monthly delivery of diapers, wipes & skincare' },
        { icon: <BabyCareIcons.Bath />, text: 'Baby bathing & hygiene essentials' },
        { icon: <BabyCareIcons.Caregiver />, text: 'Up to 8 hours/day babysitter support' },
        { icon: <BabyCareIcons.Feeding />, text: 'Basic feeding & diaper change assistance' },
        { icon: '📞', text: 'Monthly check-in & advice line' },
        { icon: '🧼', text: 'Nursery cleaning instructions' },
        { icon: '📊', text: 'Monthly growth tracking reports' },
        { icon: '💉', text: 'Vaccination reminders' }
      ],
      icon: <BabyCareIcons.Basic />,
      color: '#4CAF50',
      description: 'For parents who primarily want help with essentials and occasional babysitter support'
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 8999,
      duration: 'month',
      features: [
        { icon: '✅', text: 'Everything in Basic, plus:' },
        { icon: '⏰', text: 'Extended caregiver hours (12 hours/day)' },
        { icon: '✨', text: 'Enhanced hygiene & regular bathing' },
        { icon: <BabyCareIcons.Play />, text: 'Play & developmental support' },
        { icon: <BabyCareIcons.Sleep />, text: 'Sleep & routine establishment' },
        { icon: '📊', text: 'Weekly progress reports & analytics' },
        { icon: '🧸', text: 'Age-appropriate toys & activities' },
        { icon: '🏥', text: 'Monthly doctor consultations' },
        { icon: '📱', text: 'Mobile app with real-time updates' },
        { icon: '📈', text: 'Growth milestone tracking' }
      ],
      icon: <BabyCareIcons.Premium />,
      color: '#2196F3',
      description: 'For parents who want consistent care with developmental support'
    },
    {
      id: 'deluxe',
      name: 'Deluxe Plan',
      price: 14999,
      duration: 'month',
      features: [
        { icon: '✅', text: 'Everything in Premium, plus:' },
        { icon: '🏠', text: '24×7 live-in caregiver/nanny' },
        { icon: <BabyCareIcons.Doctor />, text: 'Medical/health monitoring support' },
        { icon: '👨‍⚕️', text: 'Expert pediatrician consultations (weekly)' },
        { icon: '🤱', text: 'Postnatal & mother support' },
        { icon: '🌿', text: 'Premium organic supplies' },
        { icon: '🔄', text: 'Flexible long-term care guarantee' },
        { icon: '🚨', text: 'Emergency replacement guarantee' },
        { icon: '📋', text: 'Comprehensive health assessment' },
        { icon: '💊', text: 'Medicine management system' },
        { icon: '🎯', text: 'Personalized development plan' },
        { icon: '📲', text: '24/7 video monitoring access' }
      ],
      icon: <BabyCareIcons.Deluxe />,
      color: '#9C27B0',
      description: 'Complete round-the-clock care with expert guidance'
    }
  ];

  // Baby care operations data
  const babyCareOperations = [
    {
      category: 'Daily Care',
      icon: '📅',
      color: '#4CAF50',
      operations: [
        { name: 'Feeding Schedule Management', icon: '🍼', description: 'Regular feeding times and tracking' },
        { name: 'Diaper Changes', icon: '👶', description: 'Regular diaper changes and hygiene maintenance' },
        { name: 'Bathing & Grooming', icon: '🛁', description: 'Daily baths, nail trimming, hair care' },
        { name: 'Sleep Monitoring', icon: '😴', description: 'Sleep pattern tracking and nap schedules' }
      ]
    },
    {
      category: 'Health & Hygiene',
      icon: '🏥',
      color: '#2196F3',
      operations: [
        { name: 'Temperature Monitoring', icon: '🌡️', description: 'Regular temperature checks' },
        { name: 'Vaccination Management', icon: '💉', description: 'Vaccination schedule tracking and reminders' },
        { name: 'Medicine Administration', icon: '💊', description: 'Medicine reminders and tracking' },
        { name: 'Nursery Sanitization', icon: '🧼', description: 'Regular cleaning and disinfection' }
      ]
    },
    {
      category: 'Development & Growth',
      icon: '📈',
      color: '#FF9800',
      operations: [
        { name: 'Play Time Activities', icon: '🎮', description: 'Age-appropriate play and stimulation' },
        { name: 'Milestone Tracking', icon: '📊', description: 'Growth and development milestones' },
        { name: 'Cognitive Exercises', icon: '🧠', description: 'Brain development activities' },
        { name: 'Motor Skills Development', icon: '🏃', description: 'Physical activity and movement' }
      ]
    },
    {
      category: 'Support Services',
      icon: '🛟',
      color: '#9C27B0',
      operations: [
        { name: '24/7 Caregiver Support', icon: '📞', description: 'Round-the-clock assistance' },
        { name: 'Expert Consultations', icon: '👨‍⚕️', description: 'Pediatrician and specialist access' },
        { name: 'Parent Education', icon: '📚', description: 'Caregiving workshops and training' },
        { name: 'Emergency Response', icon: '🚨', description: 'Emergency protocol and response' }
      ]
    }
  ];

  // Age-based development guidelines (0-5 years)
  const developmentGuidelines = [
    {
      age: '0-3 Months',
      milestones: [
        'Turns head towards sounds',
        'Follows objects with eyes',
        'Smiles spontaneously',
        'Coos and makes gurgling sounds'
      ],
      healthChecks: ['Weight gain monitoring', 'Reflex assessment', 'Hearing test'],
      planCoverage: ['All Plans', 'Premium+', 'Deluxe Only']
    },
    {
      age: '4-6 Months',
      milestones: [
        'Rolls over in both directions',
        'Sits with support',
        'Laughs and squeals',
        'Reaches for objects'
      ],
      healthChecks: ['Vision screening', 'Head circumference', 'Muscle tone assessment'],
      planCoverage: ['All Plans', 'Premium+', 'Deluxe Only']
    },
    {
      age: '7-9 Months',
      milestones: [
        'Crawls on hands and knees',
        'Pulls to stand',
        'Uses pincer grasp',
        'Understands "no"'
      ],
      healthChecks: ['Solid food introduction', 'Teething check', 'Social development'],
      planCoverage: ['Premium+', 'Deluxe Only', 'Deluxe Only']
    },
    {
      age: '10-12 Months',
      milestones: [
        'Walks holding furniture',
        'Says "mama" and "dada"',
        'Points at objects',
        'Follows simple commands'
      ],
      healthChecks: ['First birthday checkup', 'Language assessment', 'Mobility evaluation'],
      planCoverage: ['Premium+', 'Deluxe Only', 'Deluxe Only']
    },
    {
      age: '1-2 Years',
      milestones: [
        'Walks independently',
        'Speaks 20+ words',
        'Climbs stairs with help',
        'Uses spoon'
      ],
      healthChecks: ['Annual checkup', 'Speech development', 'Social skills'],
      planCoverage: ['Premium+', 'Deluxe Only', 'Deluxe Only']
    },
    {
      age: '2-3 Years',
      milestones: [
        'Runs and jumps',
        'Speaks in sentences',
        'Recognizes colors',
        'Toilet training'
      ],
      healthChecks: ['Dental checkup', 'Vision and hearing', 'Behavioral assessment'],
      planCoverage: ['Premium+', 'Deluxe Only', 'Deluxe Only']
    },
    {
      age: '3-5 Years',
      milestones: [
        'Rides tricycle',
        'Counts to 10',
        'Dresses self',
        'Plays cooperatively'
      ],
      healthChecks: ['Preschool readiness', 'Fine motor skills', 'Cognitive assessment'],
      planCoverage: ['Premium+', 'Deluxe Only', 'Deluxe Only']
    }
  ];

  // Steps for the subscription process
  const steps = ['Select Plan', 'Baby Details', 'Parent Details', 'Caregiver Preferences', 'Payment'];

  // Initialize Razorpay
  useEffect(() => {
    const initializeRazorpay = async () => {
      const isLoaded = await loadRazorpayScript();
      setRazorpayLoaded(isLoaded);
      if (!isLoaded) {
        setSnackbar({
          open: true,
          message: 'Failed to load payment system. Please refresh the page.',
          severity: 'error'
        });
      }
    };
    initializeRazorpay();
  }, []);

  // Handle plan selection
  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setActiveStep(1);
  };

  // Handle input changes
  const handleBabyDetailsChange = (e) => {
    setBabyDetails({
      ...babyDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleParentDetailsChange = (e) => {
    setParentDetails({
      ...parentDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleCaregiverPreferencesChange = (e) => {
    const { name, value, checked, type } = e.target;
    setCaregiverPreferences({
      ...caregiverPreferences,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Validate current step
  const validateStep = (step) => {
    switch (step) {
      case 0:
        return selectedPlan !== null;
      case 1:
        return babyDetails.name && babyDetails.dateOfBirth && babyDetails.gender;
      case 2:
        return parentDetails.email && parentDetails.phone && parentDetails.emergencyContact;
      case 3:
        return caregiverPreferences.preferredHours && caregiverPreferences.shiftPreference;
      default:
        return true;
    }
  };

  // Phone validation
  const validatePhoneNumber = (phone) => {
    if (phone.length !== 10) {
      return 'Phone number must be exactly 10 digits';
    }
    const validStartDigits = ['6', '7', '8', '9'];
    if (!validStartDigits.includes(phone.charAt(0))) {
      return 'Phone number must start with 6, 7, 8, or 9';
    }
    if (!/^\d+$/.test(phone)) {
      return 'Phone number must contain only digits';
    }
    return '';
  };

  // Handle phone input
  const handlePhoneInput = (value) => {
    const digitsOnly = value.replace(/\D/g, '');
    const limitedDigits = digitsOnly.slice(0, 10);
    setTempPhone(limitedDigits);
    
    if (limitedDigits.length > 0) {
      const error = validatePhoneNumber(limitedDigits);
      setPhoneError(error);
    } else {
      setPhoneError('');
    }
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(activeStep)) {
      if (activeStep === steps.length - 2) {
        showPhoneConfirmation();
      } else {
        setActiveStep((prevStep) => prevStep + 1);
      }
    } else {
      setSnackbar({
        open: true,
        message: 'Please fill all required fields',
        severity: 'error'
      });
    }
  };

  // Handle back step
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  // Show phone confirmation
  const showPhoneConfirmation = () => {
    setPaymentPlan(selectedPlan);
    setTempPhone(parentDetails.phone || user?.phone || '');
    setPhoneError('');
    setShowPhoneConfirm(true);
  };

  // Initialize Razorpay payment
  const initiatePayment = async () => {
    setLoading(true);
    setShowPhoneConfirm(false);
    
    try {
      if (!razorpayLoaded) {
        throw new Error('Payment service is not available');
      }

      const options = {
        key: 'rzp_test_1DP5mmOlF5G5ag', // Replace with your Razorpay key
        amount: selectedPlan.price * 100 * parseInt(subscriptionDuration),
        currency: 'INR',
        name: 'QuickMed Baby Care',
        description: `${selectedPlan.name} - ${subscriptionDuration} month(s)`,
        handler: async function (response) {
          try {
            await verifyPayment(response);
            setPaymentSuccess(true);
            setOpenDialog(true);
            setSnackbar({
              open: true,
              message: 'Payment successful! Subscription activated.',
              severity: 'success'
            });
            
            // Save subscription
            saveSubscription();
            
            // Add notification
            addNotification(
              'Baby Care Subscription Activated',
              `Your ${selectedPlan.name} has been activated for ${babyDetails.name}`,
              'success'
            );
          } catch (error) {
            setSnackbar({
              open: true,
              message: 'Payment verification failed',
              severity: 'error'
            });
          }
        },
        prefill: {
          name: parentDetails.fatherName || parentDetails.motherName || user?.fullName,
          email: parentDetails.email,
          contact: tempPhone
        },
        notes: {
          babyName: babyDetails.name,
          subscriptionPlan: selectedPlan.name,
          duration: subscriptionDuration
        },
        theme: {
          color: selectedPlan.color
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setSnackbar({
              open: true,
              message: 'Payment was cancelled',
              severity: 'info'
            });
          }
        }
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.message || 'Payment initialization failed',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // Verify payment (simulated)
  const verifyPayment = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 2000);
    });
  };

  // Save subscription to localStorage
  const saveSubscription = () => {
    const subscriptionData = {
      id: `babycare-${Date.now()}`,
      plan: selectedPlan,
      babyDetails,
      parentDetails,
      caregiverPreferences,
      subscriptionDuration,
      startDate: startDate || new Date().toISOString().split('T')[0],
      status: 'active',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + (parseInt(subscriptionDuration) * 30 * 24 * 60 * 60 * 1000)).toISOString()
    };

    const existingSubscriptions = JSON.parse(localStorage.getItem('babycareSubscriptions') || '[]');
    existingSubscriptions.push(subscriptionData);
    localStorage.setItem('babycareSubscriptions', JSON.stringify(existingSubscriptions));
  };

  // Handle subscription start
  const handleStartSubscription = () => {
    setOpenDialog(false);
    resetForm();
    setActiveTab(1); // Switch to Baby Profile tab
  };

  // Reset form
  const resetForm = () => {
    setSelectedPlan(null);
    setActiveStep(0);
    setBabyDetails({
      name: '',
      dateOfBirth: '',
      gender: '',
      bloodGroup: '',
      weight: '',
      height: '',
      allergies: '',
      specialNeeds: ''
    });
    setParentDetails({
      fatherName: user?.fullName?.split(' ')[0] || '',
      motherName: '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: '',
      emergencyContact: ''
    });
    setCaregiverPreferences({
      preferredHours: '8',
      shiftPreference: 'day',
      specialRequirements: '',
      includeWeekends: false,
      includeHolidays: false
    });
    setSubscriptionDuration('1');
    setStartDate('');
  };

  // Baby Reports Functions
  const handleAddReport = () => {
    setNewReport({
      type: 'checkup',
      date: new Date().toISOString().split('T')[0],
      doctorName: '',
      findings: '',
      weight: '',
      height: '',
      headCircumference: '',
      notes: '',
      file: null
    });
    setOpenReportDialog(true);
  };

  const handleSaveReport = () => {
    const report = {
      id: Date.now(),
      ...newReport,
      babyName: babyDetails.name,
      createdAt: new Date().toISOString()
    };
    
    setBabyReports([report, ...babyReports]);
    setOpenReportDialog(false);
    
    setSnackbar({
      open: true,
      message: 'Report added successfully!',
      severity: 'success'
    });
  };

  const handleDownloadReport = (report) => {
    // Simulate download
    const content = `
Baby Care Report
----------------
Baby Name: ${babyDetails.name}
Date: ${report.date}
Type: ${report.type}
Doctor: ${report.doctorName}
Findings: ${report.findings}
Weight: ${report.weight} kg
Height: ${report.height} cm
Head Circumference: ${report.headCircumference} cm
Notes: ${report.notes}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `baby-report-${report.date}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Vaccination Functions
  const handleMarkVaccination = (id, status) => {
    setVaccinationSchedule(prev => 
      prev.map(vaccine => 
        vaccine.id === id ? { ...vaccine, status, date: status === 'completed' ? new Date().toISOString().split('T')[0] : vaccine.date } : vaccine
      )
    );
    
    setSnackbar({
      open: true,
      message: `Vaccination marked as ${status}`,
      severity: 'success'
    });
  };

  const handleAddVaccination = () => {
    const newVaccine = {
      id: Date.now(),
      name: 'New Vaccine',
      age: 'Custom Age',
      dose: 'Single',
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };
    
    setVaccinationSchedule([...vaccinationSchedule, newVaccine]);
  };

  // Growth Milestone Functions
  const handleUpdateMilestone = (id, status) => {
    setGrowthMilestones(prev =>
      prev.map(milestone =>
        milestone.id === id ? { ...milestone, status, date: status === 'achieved' ? new Date().toISOString().split('T')[0] : milestone.date } : milestone
      )
    );
  };

  // Render Development Guidelines
  const renderDevelopmentGuidelines = () => (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, color: colors.primary }}>
        Development Guidelines (0-5 Years)
      </Typography>
      <Grid container spacing={3}>
        {developmentGuidelines.map((guideline, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%', borderLeft: `4px solid ${colors.primary}` }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" sx={{ color: colors.primary, fontWeight: 'bold' }}>
                    {guideline.age}
                  </Typography>
                  <Chip 
                    label={selectedPlan?.id === 'deluxe' ? 'Covered' : 'Check Plan'} 
                    size="small" 
                    color={selectedPlan?.id === 'deluxe' ? 'success' : 'warning'}
                  />
                </Box>
                
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography fontWeight="medium">Key Milestones</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List dense>
                      {guideline.milestones.map((milestone, idx) => (
                        <ListItem key={idx} sx={{ px: 0, py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 30 }}>
                            <CheckCircleIcon color="success" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={milestone} />
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography fontWeight="medium">Health Checks</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List dense>
                      {guideline.healthChecks.map((check, idx) => (
                        <ListItem key={idx} sx={{ px: 0, py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 30 }}>
                            <HospitalIcon color="primary" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText 
                            primary={check} 
                            secondary={guideline.planCoverage[idx]}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Render step content
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, color: colors.primary }}>
              Choose Your Baby Care Plan
            </Typography>
            <Grid container spacing={3}>
              {subscriptionPlans.map((plan) => (
                <Grid item xs={12} md={4} key={plan.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      border: selectedPlan?.id === plan.id ? `2px solid ${plan.color}` : '1px solid #e0e0e0',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 6
                      }
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: `${plan.color}20`, color: plan.color, mr: 2, width: 50, height: 50 }}>
                          {plan.icon}
                        </Avatar>
                        <Typography variant="h5" component="div" sx={{ color: plan.color, fontWeight: 'bold' }}>
                          {plan.name}
                        </Typography>
                      </Box>
                      <Typography variant="h4" sx={{ color: plan.color, fontWeight: 'bold', mb: 1 }}>
                        ₹{plan.price.toLocaleString()}
                        <Typography variant="body2" component="span" sx={{ color: 'text.secondary', ml: 1 }}>
                          /{plan.duration}
                        </Typography>
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {plan.description}
                      </Typography>
                      <Divider sx={{ my: 2 }} />
                      <List dense>
                        {plan.features.map((feature, index) => (
                          <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36, color: plan.color }}>
                              {feature.icon}
                            </ListItemIcon>
                            <ListItemText 
                              primary={feature.text} 
                              primaryTypographyProps={{ variant: 'body2' }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                    <CardActions>
                      <Button
                        fullWidth
                        variant={selectedPlan?.id === plan.id ? "contained" : "outlined"}
                        sx={{
                          bgcolor: selectedPlan?.id === plan.id ? plan.color : 'transparent',
                          color: selectedPlan?.id === plan.id ? 'white' : plan.color,
                          borderColor: plan.color,
                          '&:hover': {
                            bgcolor: plan.color,
                            color: 'white'
                          }
                        }}
                        onClick={() => handlePlanSelect(plan)}
                      >
                        {selectedPlan?.id === plan.id ? 'Selected' : 'Select Plan'}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, color: colors.primary }}>
              Baby Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  required
                  fullWidth
                  label="Baby's Name"
                  name="name"
                  value={babyDetails.name}
                  onChange={handleBabyDetailsChange}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>👶</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  required
                  fullWidth
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={babyDetails.dateOfBirth}
                  onChange={handleBabyDetailsChange}
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>📅</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Gender</InputLabel>
                  <Select
                    name="gender"
                    value={babyDetails.gender}
                    onChange={handleBabyDetailsChange}
                    startAdornment={<span style={{ marginRight: 8 }}>👦</span>}
                  >
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Blood Group</InputLabel>
                  <Select
                    name="bloodGroup"
                    value={babyDetails.bloodGroup}
                    onChange={handleBabyDetailsChange}
                    startAdornment={<span style={{ marginRight: 8 }}>🩸</span>}
                  >
                    <MenuItem value="A+">A+</MenuItem>
                    <MenuItem value="A-">A-</MenuItem>
                    <MenuItem value="B+">B+</MenuItem>
                    <MenuItem value="B-">B-</MenuItem>
                    <MenuItem value="O+">O+</MenuItem>
                    <MenuItem value="O-">O-</MenuItem>
                    <MenuItem value="AB+">AB+</MenuItem>
                    <MenuItem value="AB-">AB-</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Weight (kg)"
                  name="weight"
                  value={babyDetails.weight}
                  onChange={handleBabyDetailsChange}
                  type="number"
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>⚖️</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Height (cm)"
                  name="height"
                  value={babyDetails.height}
                  onChange={handleBabyDetailsChange}
                  type="number"
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>📏</span>
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Allergies (if any)"
                  name="allergies"
                  value={babyDetails.allergies}
                  onChange={handleBabyDetailsChange}
                  placeholder="List any known allergies..."
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Special Needs/Requirements"
                  name="specialNeeds"
                  value={babyDetails.specialNeeds}
                  onChange={handleBabyDetailsChange}
                  placeholder="Any special care requirements..."
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, color: colors.primary }}>
              Parent Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Father's Name"
                  name="fatherName"
                  value={parentDetails.fatherName}
                  onChange={handleParentDetailsChange}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>👨</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Mother's Name"
                  name="motherName"
                  value={parentDetails.motherName}
                  onChange={handleParentDetailsChange}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>👩</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  required
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={parentDetails.email}
                  onChange={handleParentDetailsChange}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>📧</span>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  required
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={parentDetails.phone}
                  onChange={handleParentDetailsChange}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>📱</span>
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Address"
                  name="address"
                  value={parentDetails.address}
                  onChange={handleParentDetailsChange}
                  placeholder="Full address for caregiver visits"
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>🏠</span>
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Emergency Contact"
                  name="emergencyContact"
                  value={parentDetails.emergencyContact}
                  onChange={handleParentDetailsChange}
                  helperText="Contact number in case of emergencies"
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>🚨</span>
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, color: colors.primary }}>
              Caregiver Preferences
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Preferred Care Hours</InputLabel>
                  <Select
                    name="preferredHours"
                    value={caregiverPreferences.preferredHours}
                    onChange={handleCaregiverPreferencesChange}
                  >
                    <MenuItem value="4">4 hours/day</MenuItem>
                    <MenuItem value="8">8 hours/day</MenuItem>
                    <MenuItem value="12">12 hours/day</MenuItem>
                    <MenuItem value="24">24 hours/day</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Shift Preference</InputLabel>
                  <Select
                    name="shiftPreference"
                    value={caregiverPreferences.shiftPreference}
                    onChange={handleCaregiverPreferencesChange}
                  >
                    <MenuItem value="day">Day Shift (8 AM - 8 PM)</MenuItem>
                    <MenuItem value="night">Night Shift (8 PM - 8 AM)</MenuItem>
                    <MenuItem value="flexible">Flexible</MenuItem>
                    <MenuItem value="24x7">24x7 Coverage</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Special Requirements for Caregiver"
                  name="specialRequirements"
                  value={caregiverPreferences.specialRequirements}
                  onChange={handleCaregiverPreferencesChange}
                  placeholder="e.g., Experience with twins, Knowledge of sign language, CPR certified, etc."
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      name="includeWeekends"
                      checked={caregiverPreferences.includeWeekends}
                      onChange={handleCaregiverPreferencesChange}
                    />
                  }
                  label="Include Weekend Care"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      name="includeHolidays"
                      checked={caregiverPreferences.includeHolidays}
                      onChange={handleCaregiverPreferencesChange}
                    />
                  }
                  label="Include Holiday Care"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Subscription Duration (months)"
                  type="number"
                  value={subscriptionDuration}
                  onChange={(e) => setSubscriptionDuration(e.target.value)}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>📅</span>
                  }}
                  inputProps={{ min: 1, max: 12 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Preferred Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    startAdornment: <span style={{ marginRight: 8 }}>🎯</span>
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 4:
        return (
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, color: colors.primary }}>
              Payment Summary
            </Typography>
            {selectedPlan && (
              <Paper sx={{ p: 3, mb: 3, bgcolor: `${selectedPlan.color}10`, borderLeft: `4px solid ${selectedPlan.color}` }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="h5" gutterBottom>
                      Order Summary
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography color="text.secondary">Plan:</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography align="right" fontWeight="bold" sx={{ color: selectedPlan.color }}>
                      {selectedPlan.name}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography color="text.secondary">Duration:</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography align="right">
                      {subscriptionDuration} month(s)
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography color="text.secondary">Monthly Price:</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography align="right">
                      ₹{selectedPlan.price.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography color="text.secondary">Total Amount:</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography align="right" variant="h6" sx={{ color: selectedPlan.color, fontWeight: 'bold' }}>
                      ₹{(selectedPlan.price * parseInt(subscriptionDuration)).toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      You will be redirected to Razorpay's secure payment gateway to complete your purchase.
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  // Render Baby Profile Tab
  const renderBabyProfile = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ color: colors.primary, fontWeight: 'bold' }}>
          👶 Baby Profile: {babyDetails.name || 'Not Set'}
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={() => setActiveTab(0)}
          sx={{ color: colors.primary }}
        >
          Back to Plans
        </Button>
      </Box>

      {babyDetails.name ? (
        <Grid container spacing={3}>
          {/* Baby Information Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: colors.primary }}>
                  Baby Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText 
                      primary="Name" 
                      secondary={babyDetails.name}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Date of Birth" 
                      secondary={babyDetails.dateOfBirth}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Gender" 
                      secondary={babyDetails.gender}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Blood Group" 
                      secondary={babyDetails.bloodGroup || 'Not specified'}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Weight & Height" 
                      secondary={`${babyDetails.weight} kg / ${babyDetails.height} cm`}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Health Stats Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: colors.primary }}>
                  Health Statistics
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Vaccination Progress
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={60} 
                    sx={{ height: 10, borderRadius: 5, mb: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    6 of 10 vaccinations completed
                  </Typography>
                </Box>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Growth Percentile
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={75} 
                    sx={{ height: 10, borderRadius: 5, mb: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    75th percentile for age
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" gutterBottom>
                    Next Checkup
                  </Typography>
                  <Chip 
                    icon={<CalendarIcon />}
                    label="2024-03-15"
                    color="warning"
                    variant="outlined"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Vaccination Schedule */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ color: colors.primary, fontWeight: 'bold' }}>
                    💉 Vaccination Schedule
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddVaccination}
                    size="small"
                  >
                    Add Vaccine
                  </Button>
                </Box>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Vaccine</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Dose</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {vaccinationSchedule.map((vaccine) => (
                        <TableRow key={vaccine.id}>
                          <TableCell>{vaccine.name}</TableCell>
                          <TableCell>{vaccine.age}</TableCell>
                          <TableCell>{vaccine.dose}</TableCell>
                          <TableCell>
                            <Chip 
                              label={vaccine.status}
                              size="small"
                              color={
                                vaccine.status === 'completed' ? 'success' :
                                vaccine.status === 'upcoming' ? 'warning' : 'default'
                              }
                            />
                          </TableCell>
                          <TableCell>{vaccine.date}</TableCell>
                          <TableCell>
                            <Tooltip title="Mark as completed">
                              <IconButton 
                                size="small"
                                onClick={() => handleMarkVaccination(vaccine.id, 'completed')}
                                disabled={vaccine.status === 'completed'}
                              >
                                <CheckCircleIcon />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Set as upcoming">
                              <IconButton 
                                size="small"
                                onClick={() => handleMarkVaccination(vaccine.id, 'upcoming')}
                              >
                                <NotificationsIcon />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Baby Reports */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ color: colors.primary, fontWeight: 'bold' }}>
                    📋 Baby Reports & Documents
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddReport}
                    sx={{ bgcolor: colors.primary }}
                  >
                    Add Report
                  </Button>
                </Box>
                
                <Grid container spacing={2}>
                  {babyReports.map((report) => (
                    <Grid item xs={12} md={6} key={report.id}>
                      <Card variant="outlined">
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                            <Box>
                              <Typography variant="subtitle1" fontWeight="bold">
                                {report.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {report.date} • {report.doctor}
                              </Typography>
                            </Box>
                            <Chip 
                              label={report.type}
                              size="small"
                              color={report.type === 'vaccination' ? 'primary' : 'secondary'}
                            />
                          </Box>
                          <Typography variant="body2" paragraph>
                            {report.description}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                              size="small"
                              startIcon={<DownloadIcon />}
                              onClick={() => handleDownloadReport(report)}
                            >
                              Download
                            </Button>
                            <Button
                              size="small"
                              startIcon={<VisibilityIcon />}
                              onClick={() => {/* View report details */}}
                            >
                              View
                            </Button>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Growth Milestones */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: colors.primary, fontWeight: 'bold' }}>
                  📈 Growth Milestones
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Age</TableCell>
                        <TableCell>Milestone</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Achieved Date</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {growthMilestones.map((milestone) => (
                        <TableRow key={milestone.id}>
                          <TableCell>{milestone.age}</TableCell>
                          <TableCell>{milestone.milestone}</TableCell>
                          <TableCell>
                            <Chip 
                              label={milestone.status}
                              size="small"
                              color={
                                milestone.status === 'achieved' ? 'success' :
                                milestone.status === 'in-progress' ? 'warning' : 'default'
                              }
                            />
                          </TableCell>
                          <TableCell>{milestone.date}</TableCell>
                          <TableCell>
                            <IconButton 
                              size="small"
                              onClick={() => handleUpdateMilestone(milestone.id, 'achieved')}
                              disabled={milestone.status === 'achieved'}
                            >
                              <CheckCircleIcon />
                            </IconButton>
                            <IconButton 
                              size="small"
                              onClick={() => handleUpdateMilestone(milestone.id, 'in-progress')}
                            >
                              <TimelineIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <ChildCareIcon sx={{ fontSize: 64, color: colors.softtext, mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No baby profile created yet
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Complete the subscription process to create a baby profile and access all features
          </Typography>
          <Button
            variant="contained"
            onClick={() => setActiveTab(0)}
            sx={{ bgcolor: colors.primary }}
          >
            Subscribe Now
          </Button>
        </Box>
      )}
    </Box>
  );

  // Add Report Dialog
  const ReportDialog = () => (
    <Dialog 
      open={openReportDialog} 
      onClose={() => setOpenReportDialog(false)}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>Add Baby Report</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Report Type</InputLabel>
              <Select
                value={newReport.type}
                onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                label="Report Type"
              >
                <MenuItem value="checkup">Regular Checkup</MenuItem>
                <MenuItem value="vaccination">Vaccination</MenuItem>
                <MenuItem value="emergency">Emergency Visit</MenuItem>
                <MenuItem value="development">Development Assessment</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="date"
              label="Date"
              value={newReport.date}
              onChange={(e) => setNewReport({...newReport, date: e.target.value})}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Doctor's Name"
              value={newReport.doctorName}
              onChange={(e) => setNewReport({...newReport, doctorName: e.target.value})}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Findings"
              value={newReport.findings}
              onChange={(e) => setNewReport({...newReport, findings: e.target.value})}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Weight (kg)"
              type="number"
              value={newReport.weight}
              onChange={(e) => setNewReport({...newReport, weight: e.target.value})}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Height (cm)"
              type="number"
              value={newReport.height}
              onChange={(e) => setNewReport({...newReport, height: e.target.value})}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Head Circumference (cm)"
              type="number"
              value={newReport.headCircumference}
              onChange={(e) => setNewReport({...newReport, headCircumference: e.target.value})}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Additional Notes"
              value={newReport.notes}
              onChange={(e) => setNewReport({...newReport, notes: e.target.value})}
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              component="label"
              fullWidth
            >
              Upload Document
              <input
                type="file"
                hidden
                onChange={(e) => setNewReport({...newReport, file: e.target.files[0]})}
              />
            </Button>
            {newReport.file && (
              <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                Selected: {newReport.file.name}
              </Typography>
            )}
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenReportDialog(false)}>Cancel</Button>
        <Button onClick={handleSaveReport} variant="contained">
          Save Report
        </Button>
      </DialogActions>
    </Dialog>
  );

  // Phone Confirmation Modal
  const PhoneConfirmationModal = () => {
    if (!showPhoneConfirm) return null;

    const handlePhoneConfirmClick = () => {
      const validationError = validatePhoneNumber(tempPhone);
      
      if (validationError) {
        setPhoneError(validationError);
        return;
      }
      
      // Update parent details with confirmed phone
      setParentDetails(prev => ({ ...prev, phone: tempPhone }));
      
      // Proceed with payment
      initiatePayment();
    };

    return (
      <Dialog 
        open={showPhoneConfirm} 
        onClose={() => setShowPhoneConfirm(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ color: colors.primary, fontWeight: 'bold' }}>
          Confirm Contact Details
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter your mobile number to proceed with payment
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              border: `1px solid ${phoneError ? '#f44336' : tempPhone.length === 10 && !phoneError ? '#4CAF50' : '#ddd'}`,
              borderRadius: '8px',
              padding: '12px 15px',
              backgroundColor: '#f9f9f9'
            }}>
              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                mr: 2,
                pr: 2,
                borderRight: '1px solid #ddd'
              }}>
                <Typography sx={{ mr: 1, color: colors.darktext }}>+91</Typography>
                <span style={{ color: colors.softtext }}>▼</span>
              </Box>
              <input
                type="tel"
                value={tempPhone}
                onChange={(e) => handlePhoneInput(e.target.value)}
                placeholder="6300604470"
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '16px',
                  color: colors.darktext,
                  minWidth: '0'
                }}
                maxLength={10}
                autoFocus
              />
            </Box>
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              mt: 1 
            }}>
              <Typography variant="caption" color={phoneError ? 'error' : colors.softtext}>
                {phoneError || `${tempPhone.length}/10 digits`}
              </Typography>
              {tempPhone.length === 10 && !phoneError && (
                <Typography variant="caption" color="success.main" fontWeight="bold">
                  ✓ Valid number
                </Typography>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setShowPhoneConfirm(false)}
            sx={{ color: colors.softtext }}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePhoneConfirmClick}
            disabled={tempPhone.length !== 10 || !!phoneError}
            variant="contained"
            sx={{ 
              bgcolor: colors.primary,
              '&:hover': { bgcolor: colors.darktext }
            }}
          >
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  // Render baby care operations
  const renderOperations = () => (
    <Box sx={{ mt: 6 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 4, color: colors.primary, fontWeight: 'bold' }}>
        Complete Baby Care Operations
      </Typography>
      <Grid container spacing={3}>
        {babyCareOperations.map((category, categoryIndex) => (
          <Grid item xs={12} md={6} key={categoryIndex}>
            <Card sx={{ 
              height: '100%', 
              borderTop: `4px solid ${category.color}`,
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4
              }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ 
                    bgcolor: `${category.color}20`, 
                    color: category.color, 
                    mr: 2,
                    width: 40,
                    height: 40
                  }}>
                    {category.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ color: category.color, fontWeight: 'bold' }}>
                    {category.category}
                  </Typography>
                </Box>
                <List>
                  {category.operations.map((operation, opIndex) => (
                    <ListItem key={opIndex} sx={{ px: 0, py: 1 }}>
                      <ListItemIcon>
                        <Avatar sx={{ bgcolor: `${category.color}20`, color: category.color, width: 36, height: 36 }}>
                          {operation.icon}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body1" fontWeight="medium">
                            {operation.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="body2" color="text.secondary">
                            {operation.description}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Main render
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ color: colors.primary, fontWeight: 'bold' }}>
          👶 Baby Care & Development
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Complete baby care solutions with health tracking, vaccination management, and developmental guidance
        </Typography>
        <Button
          variant="outlined"
          sx={{ 
            mt: 2, 
            borderColor: colors.primary, 
            color: colors.primary,
            '&:hover': {
              borderColor: colors.darktext,
              color: colors.darktext
            }
          }}
          onClick={() => setActiveView('dashboard')}
        >
          ← Back to Dashboard
        </Button>
      </Box>

      {/* Tabs Navigation */}
      <Paper sx={{ mb: 4 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          centered
          sx={{
            '& .MuiTab-root': { fontWeight: 'bold' },
            '& .Mui-selected': { color: `${colors.primary} !important` }
          }}
        >
          <Tab label="Subscription Plans" />
          <Tab label="Baby Profile & Reports" />
          <Tab label="Development Guidelines" />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      {activeTab === 0 && (
        <Box>
          {/* Stepper */}
          <Paper sx={{ p: 3, mb: 4, bgcolor: colors.softbg }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Paper>

          {/* Step Content */}
          <Paper sx={{ p: 4, mb: 4, bgcolor: 'white' }}>
            {renderStepContent(activeStep)}
          </Paper>

          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 6 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ color: colors.primary }}
            >
              ← Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={loading || (activeStep === 0 && !selectedPlan)}
              sx={{ 
                bgcolor: colors.primary,
                '&:hover': { bgcolor: colors.darktext },
                '&:disabled': { bgcolor: '#ccc' }
              }}
              startIcon={activeStep === steps.length - 2 ? <span>💳</span> : null}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: 'white' }} />
              ) : activeStep === steps.length - 2 ? (
                'Proceed to Payment'
              ) : activeStep === steps.length - 1 ? (
                'Complete'
              ) : (
                'Next →'
              )}
            </Button>
          </Box>

          {/* Baby Care Operations */}
          {renderOperations()}
        </Box>
      )}

      {activeTab === 1 && renderBabyProfile()}
      
      {activeTab === 2 && renderDevelopmentGuidelines()}

      {/* Success Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: '#4CAF50', fontWeight: 'bold' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircleIcon />
            Subscription Activated Successfully!
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Your <strong>{selectedPlan?.name}</strong> has been activated for <strong>{babyDetails.name}</strong>.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            A confirmation email has been sent to {parentDetails.email}. 
            Our caregiver will contact you within 24 hours to schedule the first visit.
          </Typography>
          <Box sx={{ mt: 3, p: 2, bgcolor: colors.softbg, borderRadius: 1 }}>
            <Typography variant="body2" fontWeight="medium">
              Next Steps:
            </Typography>
            <List dense>
              <ListItem sx={{ px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <span>1️⃣</span>
                </ListItemIcon>
                <ListItemText primary="Expect a call from our team within 24 hours" />
              </ListItem>
              <ListItem sx={{ px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <span>2️⃣</span>
                </ListItemIcon>
                <ListItemText primary="Schedule your first caregiver visit" />
              </ListItem>
              <ListItem sx={{ px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 30 }}>
                  <span>3️⃣</span>
                </ListItemIcon>
                <ListItemText primary="Access baby profile and tracking features" />
              </ListItem>
            </List>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleStartSubscription}
            variant="contained"
            sx={{ 
              bgcolor: colors.primary,
              '&:hover': { bgcolor: colors.darktext }
            }}
          >
            Go to Baby Profile
          </Button>
        </DialogActions>
      </Dialog>

      {/* Report Dialog */}
      <ReportDialog />

      {/* Phone Confirmation Modal */}
      <PhoneConfirmationModal />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Floating Action Button for Quick Actions */}
      {activeTab === 1 && (
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            bgcolor: colors.primary
          }}
          onClick={handleAddReport}
        >
          <AddIcon />
        </Fab>
      )}
    </Container>
  );
};

export default Babycare;