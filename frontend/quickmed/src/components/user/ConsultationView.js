
// frontend code

// import React, { useState, useEffect } from 'react';

// // Doctors Data with priority indicators
// const pediatricDoctors = [
//   {
//     id: 'ped_1', name: 'Dr. Ananya Sharma', specialty: 'Pediatrics', experience: '12 years',
//     languages: 'English, Hindi, Telugu', consultationFee: '800', videoConsultFee: '500',
//     availableSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'], rating: 4.9, patients: '1.2k+',
//     description: 'Specialized in newborn care, vaccinations, and developmental disorders',
//     hospital: 'Apollo Children\'s Hospital', isPediatric: true, homeConsultation: true, homeConsultFee: '1200',
//     priority: 'L1', // High priority for critical pediatric cases
//     keywords: ['newborn', 'vaccination', 'fever', 'cough', 'diarrhea', 'rash']
//   },
//   {
//     id: 'ped_2', name: 'Dr. Rohan Patel', specialty: 'Pediatric Cardiology', experience: '15 years',
//     languages: 'English, Hindi, Gujarati', consultationFee: '1500', videoConsultFee: '1000',
//     availableSlots: ['10:00 AM', '01:00 PM', '03:30 PM'], rating: 4.8, patients: '2k+',
//     description: 'Expert in pediatric heart conditions and congenital heart defects',
//     hospital: 'Fortis Hospital', isPediatric: true, homeConsultation: false,
//     priority: 'L1',
//     keywords: ['heart', 'cardiology', 'congenital', 'ECG', 'echocardiogram']
//   },
//   {
//     id: 'ped_3', name: 'Dr. Priya Nair', specialty: 'Pediatric Neurology', experience: '10 years',
//     languages: 'English, Hindi, Malayalam', consultationFee: '1200', videoConsultFee: '800',
//     availableSlots: ['09:30 AM', '12:00 PM', '04:00 PM'], rating: 4.7, patients: '1.5k+',
//     description: 'Specialized in childhood epilepsy, developmental delays, and neurological disorders',
//     hospital: 'Manipal Hospital', isPediatric: true, homeConsultation: true, homeConsultFee: '1800',
//     priority: 'L2',
//     keywords: ['neurology', 'epilepsy', 'developmental', 'seizure', 'brain']
//   }
// ];

// const pregnancyDoctors = [
//   {
//     id: 'preg_1', name: 'Dr. Sarah Johnson', specialty: 'Obstetrics & Gynecology', experience: '15 years',
//     languages: 'English, Hindi', consultationFee: '1200', videoConsultFee: '800',
//     availableSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'], rating: 4.9, patients: '2.5k+',
//     description: 'Expert in high-risk pregnancies, prenatal care, and delivery',
//     hospital: 'Apollo Hospital', isPregnancy: true, homeConsultation: true, homeConsultFee: '1500',
//     specializations: ['High-Risk Pregnancy', 'Prenatal Ultrasound', 'Delivery'],
//     priority: 'L1', // High priority for high-risk pregnancies
//     keywords: ['high-risk', 'bleeding', 'preeclampsia', 'delivery']
//   },
//   {
//     id: 'preg_2', name: 'Dr. Meera Desai', specialty: 'Fetal Medicine', experience: '12 years',
//     languages: 'English, Hindi, Marathi', consultationFee: '2000', videoConsultFee: '1500',
//     availableSlots: ['10:00 AM', '02:00 PM'], rating: 4.9, patients: '1.8k+',
//     description: 'Specialized in fetal abnormalities, genetic counseling, and prenatal diagnostics',
//     hospital: 'Kokilaben Hospital', isPregnancy: true, homeConsultation: false,
//     priority: 'L1',
//     keywords: ['fetal', 'ultrasound', 'genetic', 'diagnostic', 'abnormality']
//   },
//   {
//     id: 'preg_3', name: 'Dr. Anjali Reddy', specialty: 'Obstetrics', experience: '8 years',
//     languages: 'English, Hindi, Telugu', consultationFee: '1000', videoConsultFee: '700',
//     availableSlots: ['09:00 AM', '11:00 AM', '03:00 PM', '05:00 PM'], rating: 4.6, patients: '1k+',
//     description: 'Expert in normal pregnancies, prenatal yoga guidance, and natural birthing',
//     hospital: 'Rainbow Hospital', isPregnancy: true, homeConsultation: true, homeConsultFee: '1300',
//     priority: 'L3',
//     keywords: ['normal', 'prenatal', 'yoga', 'natural', 'birthing']
//   }
// ];

// const generalDoctors = [
//   {
//     id: 'gen_1', name: 'Dr. Arjun Mehta', specialty: 'General Physician & Pregnancy Care', experience: '18 years',
//     languages: 'English, Hindi, Bengali', consultationFee: '900', videoConsultFee: '600',
//     availableSlots: ['08:30 AM', '11:30 AM', '03:00 PM', '06:00 PM'], rating: 4.8, patients: '3.5k+',
//     description: 'Expert in pregnancy care, routine checkups, and general health consultations for expecting mothers',
//     hospital: 'Global Health City', isGeneral: true, isPregnancy: true, homeConsultation: true, homeConsultFee: '1400',
//     specializations: ['Pregnancy Care', 'General Health', 'Preventive Medicine'],
//     priority: 'L2',
//     keywords: ['pregnancy', 'general health', 'checkup', 'preventive']
//   },
//   {
//     id: 'gen_2', name: 'Dr. Neha Gupta', specialty: 'Family Medicine', experience: '10 years',
//     languages: 'English, Hindi, Punjabi', consultationFee: '700', videoConsultFee: '500',
//     availableSlots: ['09:00 AM', '12:00 PM', '04:00 PM'], rating: 4.7, patients: '2k+',
//     description: 'Comprehensive family healthcare including pediatric and pregnancy consultations',
//     hospital: 'Max Healthcare', isGeneral: true, homeConsultation: true, homeConsultFee: '1100',
//     priority: 'L3',
//     keywords: ['family', 'primary care', 'general', 'health']
//   },
//   {
//     id: 'gen_3', name: 'Dr. Sanjay Kumar', specialty: 'Internal Medicine', experience: '20 years',
//     languages: 'English, Hindi', consultationFee: '1000', videoConsultFee: '700',
//     availableSlots: ['10:00 AM', '01:00 PM', '05:00 PM'], rating: 4.9, patients: '4k+',
//     description: 'Expert in managing chronic conditions during pregnancy and general health issues',
//     hospital: 'Medanta Hospital', isGeneral: true, homeConsultation: false,
//     priority: 'L2',
//     keywords: ['internal', 'chronic', 'diabetes', 'hypertension', 'pregnancy']
//   }
// ];

// // Priority Badge Component
// const PriorityBadge = ({ priority }) => {
//   const priorityConfig = {
//     'L1': { label: 'High Priority', color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { label: 'Medium Priority', color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { label: 'Low Priority', color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[priority] || priorityConfig['L2'];

//   return (
//     <div style={{
//       backgroundColor: config.bg,
//       color: config.color,
//       padding: '0.25rem 0.75rem',
//       borderRadius: '12px',
//       fontSize: '0.75rem',
//       fontWeight: '600',
//       display: 'inline-flex',
//       alignItems: 'center',
//       gap: '0.25rem',
//       border: `1px solid ${config.color}20`,
//       marginTop: '0.25rem'
//     }}>
//       <span>{config.icon}</span>
//       {config.label}
//     </div>
//   );
// };

// // Doctor Card Component
// const DoctorCard = ({ 
//   doctor, 
//   getAppointmentDetails, 
//   handleBookAppointmentClick, 
//   handleBookHomeConsultationClick,
//   handleBookVideoConsultationClick,
//   handleStartVideoCallClick
// }) => {
//   const clinicAppointment = getAppointmentDetails(doctor.id, 'clinic');
//   const homeAppointment = getAppointmentDetails(doctor.id, 'home');
//   const videoAppointment = getAppointmentDetails(doctor.id, 'video');
  
//   const priorityConfig = {
//     'L1': { color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[doctor.priority] || priorityConfig['L2'];

//   return (
//     <div style={doctorCardStyle}>
//       <div style={doctorCardHeaderStyle}>
//         <div style={doctorAvatarStyle}>
//           {doctor.name.charAt(0)}
//         </div>
//         <div style={doctorBasicInfoStyle}>
//           <h4 style={{ color: '#124441', margin: '0 0 0.25rem 0' }}>
//             {doctor.name}
//           </h4>
//           <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//             {doctor.specialty} • {doctor.experience}
//           </p>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
//             <span style={{ color: '#f59e0b', fontWeight: '600' }}>★ {doctor.rating}</span>
//             <span style={{ color: '#4F6F6B', fontSize: '0.85rem' }}>({doctor.patients})</span>
//             <div style={{
//               backgroundColor: config.bg,
//               color: config.color,
//               padding: '0.1rem 0.5rem',
//               borderRadius: '10px',
//               fontSize: '0.75rem',
//               fontWeight: '600',
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: '0.2rem',
//               marginLeft: '0.5rem'
//             }}>
//               {config.icon} {doctor.priority}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div style={doctorDetailsStyle}>
//         <p style={{ color: '#4F6F6B', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
//           {doctor.description}
//         </p>
//         <div style={doctorMetaStyle}>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🏥</span>
//             <span style={metaValueStyle}>{doctor.hospital}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🗣️</span>
//             <span style={metaValueStyle}>{doctor.languages}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>💰</span>
//             <span style={metaValueStyle}>Clinic: ₹{doctor.consultationFee}</span>
//           </div>
//           {doctor.videoConsultFee && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🎥</span>
//               <span style={metaValueStyle}>Video: ₹{doctor.videoConsultFee}</span>
//             </div>
//           )}
//           {doctor.homeConsultation && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🏠</span>
//               <span style={metaValueStyle}>Home: ₹{doctor.homeConsultFee}</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <div style={doctorActionsStyle}>
//         {/* Clinic Appointment Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookAppointmentClick(doctor, 'clinic');
//           }}
//           style={clinicAppointment ? bookedButtonStyle : bookButtonStyle}
//           type="button"
//         >
//           {clinicAppointment ? '✓ Clinic Booked' : `Book Clinic (₹${doctor.consultationFee})`}
//         </button>
        
//         {/* Home Consultation Button */}
//         {doctor.homeConsultation && (
//           <button 
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               handleBookHomeConsultationClick(doctor);
//             }}
//             style={homeAppointment ? bookedButtonStyle : homeConsultButtonStyle}
//             type="button"
//           >
//             {homeAppointment ? '✓ Home Visit Booked' : `Book Home (₹${doctor.homeConsultFee})`}
//           </button>
//         )}
        
//         {/* Video Consultation Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookVideoConsultationClick(doctor);
//           }}
//           style={videoAppointment ? bookedButtonStyle : videoButtonStyle}
//           type="button"
//         >
//           {videoAppointment ? '✓ Video Booked' : `Book Video (₹${doctor.videoConsultFee})`}
//         </button>
//       </div>

//       {(clinicAppointment || homeAppointment || videoAppointment) && (
//         <div style={appointmentStatusContainerStyle}>
//           {clinicAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Clinic: {clinicAppointment.date} at {clinicAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {homeAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Home: {homeAppointment.date} at {homeAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {videoAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Video: {videoAppointment.date} at {videoAppointment.time}
//               </span>
//               <button 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   handleStartVideoCallClick(doctor);
//                 }}
//                 style={startVideoButtonStyle}
//                 type="button"
//               >
//                 Start Video Call
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const ConsultationView = ({
//   doctorSearchQuery,
//   setDoctorSearchQuery,
//   setActiveView,
//   handleBookAppointment,
//   userAppointments,
//   profile,
//   addNotification
// }) => {
//   // State
//   const [showTimeSlotsModal, setShowTimeSlotsModal] = useState(false);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [selectedAppointmentTime, setSelectedAppointmentTime] = useState('');
//   const [selectedAppointmentDate, setSelectedAppointmentDate] = useState('');
//   const [selectedPriority, setSelectedPriority] = useState('');
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [appointmentType, setAppointmentType] = useState('clinic');
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [paymentAmount, setPaymentAmount] = useState(0);
//   const [paymentStatus, setPaymentStatus] = useState('pending');
//   const [paymentId, setPaymentId] = useState('');
//   const [pendingAppointment, setPendingAppointment] = useState(null);
//   const [paymentLoading, setPaymentLoading] = useState(false);
//   const [razorpayLoaded, setRazorpayLoaded] = useState(false);
//   const [showPediatricDoctors, setShowPediatricDoctors] = useState(false);
//   const [showPregnancyDoctors, setShowPregnancyDoctors] = useState(false);
//   const [showGeneralDoctors, setShowGeneralDoctors] = useState(false);
//   const [bookedAppointments, setBookedAppointments] = useState([]);
  
//   // Effects
//   useEffect(() => {
//     if (userAppointments) setBookedAppointments(userAppointments);
//   }, [userAppointments]);

//   // Initialize Razorpay
//   useEffect(() => {
//     const initializeRazorpay = async () => {
//       const isLoaded = await loadRazorpayScript();
//       setRazorpayLoaded(isLoaded);
//       if (!isLoaded && addNotification) {
//         addNotification('Payment Error', 'Payment service is not available. Please try again.', 'error');
//       }
//     };
//     initializeRazorpay();
//   }, [addNotification]);

//   // Load Razorpay Script
//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (window.Razorpay) {
//         resolve(true);
//         return;
//       }
//       const script = document.createElement('script');
//       script.src = 'https://checkout.razorpay.com/v1/checkout.js';
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   // Helper Functions
//   const getAppointmentDetails = (doctorId, type) => {
//     return bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.status === 'confirmed' && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime) > new Date()
//     );
//   };

//   const convertTo24Hour = (time12h) => {
//     if (!time12h) return '';
//     const [time, modifier] = time12h.split(' ');
//     let [hours, minutes] = time.split(':');
    
//     if (hours === '12') {
//       hours = '00';
//     }
    
//     if (modifier === 'PM') {
//       hours = parseInt(hours, 10) + 12;
//     }
    
//     return `${hours.toString().padStart(2, '0')}:${minutes}`;
//   };

//   const isTimeSlotAvailable = (doctorId, date, time, type) => {
//     const appointmentDateTime = new Date(date + 'T' + convertTo24Hour(time));
    
//     const existingAppointment = bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime).getTime() === appointmentDateTime.getTime() &&
//       appt.status === 'confirmed'
//     );
    
//     return !existingAppointment;
//   };

//   const handleBookAppointmentClick = (doctor, type = 'clinic') => {
//     setSelectedDoctor(doctor);
//     setAppointmentType(type);
//     setSelectedPriority('');
//     setSelectedAppointmentDate('');
//     setSelectedAppointmentTime('');
//     setShowTimeSlotsModal(true);
//   };

//   const handleBookHomeConsultationClick = (doctor) => {
//     if (!doctor.homeConsultation) {
//       alert(`Dr. ${doctor.name} does not offer home consultation services. Please book a clinic appointment.`);
//       handleBookAppointmentClick(doctor, 'clinic');
//       return;
//     }
//     handleBookAppointmentClick(doctor, 'home');
//   };

//   const handleBookVideoConsultationClick = (doctor) => {
//     handleBookAppointmentClick(doctor, 'video');
//   };

//   const handleConfirmAppointment = () => {
//     if (!selectedDoctor || !selectedAppointmentDate || !selectedAppointmentTime) {
//       alert('Please select date and time');
//       return;
//     }

//     // Check if time slot is available
//     if (!isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, selectedAppointmentTime, appointmentType)) {
//       alert('This time slot is already booked. Please choose another time.');
//       return;
//     }

//     const fee = appointmentType === 'home' 
//       ? parseInt(selectedDoctor.homeConsultFee || selectedDoctor.consultationFee)
//       : appointmentType === 'video'
//       ? parseInt(selectedDoctor.videoConsultFee || selectedDoctor.consultationFee)
//       : parseInt(selectedDoctor.consultationFee);

//     const newAppointment = {
//       doctorId: selectedDoctor.id,
//       doctorName: selectedDoctor.name,
//       doctorSpecialty: selectedDoctor.specialty,
//       date: selectedAppointmentDate,
//       time: selectedAppointmentTime,
//       status: 'pending',
//       priority: selectedPriority || selectedDoctor.priority || 'L2',
//       type: appointmentType,
//       fee: fee,
//       id: `appt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
//       category: selectedDoctor.isPediatric ? 'Pediatric' : 
//                 selectedDoctor.isPregnancy ? 'Pregnancy' : 
//                 selectedDoctor.isGeneral ? 'General' : 'General',
//       hospital: selectedDoctor.hospital,
//       doctorExperience: selectedDoctor.experience,
//       appointmentDateTime: new Date(selectedAppointmentDate + 'T' + convertTo24Hour(selectedAppointmentTime)).toISOString(),
//       paymentRequired: true,
//       createdAt: new Date().toISOString()
//     };

//     setPaymentAmount(fee);
//     setPendingAppointment(newAppointment);
//     setShowTimeSlotsModal(false);
//     setShowPaymentModal(true);
//   };

//   const processPayment = async (appointmentDetails) => {
//     if (!razorpayLoaded) {
//       alert('Payment system is loading, please try again in a moment.');
//       return false;
//     }

//     setPaymentLoading(true);
//     setPaymentStatus('processing');

//     try {
//       const options = {
//         key: 'rzp_test_1DP5mmOlF5G5ag',
//         amount: paymentAmount * 100,
//         currency: 'INR',
//         name: 'QuickMed Healthcare',
//         description: `${appointmentType === 'video' ? 'Video' : appointmentType === 'home' ? 'Home' : 'Clinic'} Consultation with Dr. ${selectedDoctor.name}`,
//         handler: (response) => handlePaymentSuccess(response, appointmentDetails),
//         prefill: {
//           name: profile?.fullName || 'Patient',
//           email: profile?.email || 'patient@example.com',
//           contact: profile?.phone || '9999999999'
//         },
//         theme: { color: '#009688' },
//         modal: {
//           ondismiss: () => {
//             setPaymentLoading(false);
//             setPaymentStatus('failed');
//             setTimeout(() => {
//               alert('Payment was cancelled. Please try again.');
//             }, 500);
//           }
//         }
//       };

//       const razorpayInstance = new window.Razorpay(options);
//       razorpayInstance.open();
//       return true;
//     } catch (error) {
//       console.error('Error initiating payment:', error);
//       setPaymentLoading(false);
//       setPaymentStatus('failed');
//       alert('Payment failed to initialize. Please try again.');
//       return false;
//     }
//   };

//   const handlePaymentSuccess = async (paymentResponse, appointmentDetails) => {
//     try {
//       setPaymentId(paymentResponse.razorpay_payment_id);
//       setPaymentStatus('success');
      
//       await verifyPayment(paymentResponse);
      
//       setTimeout(() => {
//         completeAppointmentBooking(appointmentDetails);
//       }, 1500);
//     } catch (error) {
//       console.error('Payment verification failed:', error);
//       setPaymentStatus('failed');
//       alert('Payment verification failed. Please contact support.');
//     }
//   };

//   const verifyPayment = () => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve({ success: true });
//       }, 2000);
//     });
//   };

//   const completeAppointmentBooking = (appointmentDetails) => {
//     const appointmentWithPayment = {
//       ...appointmentDetails,
//       status: 'confirmed',
//       payment: {
//         status: 'completed',
//         amount: paymentAmount,
//         paymentId: paymentId,
//         timestamp: new Date().toISOString(),
//         method: 'Razorpay'
//       }
//     };

//     // Handle booking through parent function
//     handleBookAppointment(appointmentWithPayment);
    
//     // Also update local state
//     setBookedAppointments(prev => [...prev, appointmentWithPayment]);
    
//     setShowPaymentModal(false);
//     setSelectedDoctor(null);
    
//     setTimeout(() => {
//       const appointmentTypeText = 
//         appointmentType === 'home' ? 'Home Consultation' : 
//         appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment';
      
//       alert(`✅ Payment Successful!\n\n${appointmentTypeText} booked successfully with Dr. ${appointmentWithPayment.doctorName}!\n\nPayment Amount: ₹${paymentAmount}\nDate: ${new Date(appointmentWithPayment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\nTime: ${appointmentWithPayment.time}\n\nYour appointment has been confirmed!`);
      
//       if (addNotification) {
//         addNotification(
//           'Appointment Confirmed',
//           `Your ${appointmentType} appointment with Dr. ${appointmentWithPayment.doctorName} has been confirmed.`,
//           'appointment'
//         );
//       }
//     }, 100);
//   };

//   // Appointment Booking Modal
//   const TimeSlotsModal = () => {
//     if (!showTimeSlotsModal || !selectedDoctor) return null;

//     const fee = appointmentType === 'home' 
//       ? selectedDoctor.homeConsultFee 
//       : appointmentType === 'video'
//       ? selectedDoctor.videoConsultFee
//       : selectedDoctor.consultationFee;

//     // Generate next 7 days
//     const next7Days = Array.from({ length: 7 }, (_, i) => {
//       const date = new Date();
//       date.setDate(date.getDate() + i);
//       return {
//         date: date.toISOString().split('T')[0],
//         day: date.toLocaleDateString('en-US', { weekday: 'short' }),
//         dateNum: date.getDate(),
//         month: date.toLocaleDateString('en-US', { month: 'short' })
//       };
//     });

//     const getAvailableTimeSlots = () => {
//       return selectedDoctor.availableSlots.filter(time => 
//         isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, time, appointmentType)
//       );
//     };

//     const availableTimeSlots = selectedAppointmentDate ? getAvailableTimeSlots() : [];

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget) {
//           setShowTimeSlotsModal(false);
//         }
//       }}>
//         <div style={timeSlotsModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={modalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Book {appointmentType === 'home' ? 'Home Consultation' : 
//                     appointmentType === 'video' ? 'Video Consultation' : 'Appointment'}
//             </h3>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={closeModalButtonStyle} 
//               type="button"
//             >
//               ×
//             </button>
//           </div>

//           <div style={modalContentStyle}>
//             {/* Doctor Info */}
//             <div style={doctorModalInfoStyle}>
//               <div style={doctorModalHeaderStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
//                   Dr. {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty} • {selectedDoctor.experience} experience
//                 </p>
//                 <div style={{ marginTop: '0.5rem' }}>
//                   <span style={consultationFeeStyle}>
//                     Fee: ₹{fee}
//                     {appointmentType === 'home' && ' (Home Consultation)'}
//                     {appointmentType === 'video' && ' (Video Consultation)'}
//                   </span>
//                 </div>
//               </div>

//               {/* Priority Selection */}
//               <div style={prioritySelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                   Select Priority Level:
//                 </label>
//                 <div style={priorityButtonsStyle}>
//                   {['L1', 'L2', 'L3'].map((priority) => (
//                     <button
//                       key={priority}
//                       onClick={() => setSelectedPriority(priority)}
//                       style={priorityButtonStyle(priority === selectedPriority)}
//                       type="button"
//                     >
//                       <PriorityBadge priority={priority} />
//                     </button>
//                   ))}
//                 </div>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.8rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
//                   {selectedPriority === 'L1' && 'High priority for emergency/urgent cases'}
//                   {selectedPriority === 'L2' && 'Medium priority for routine consultations'}
//                   {selectedPriority === 'L3' && 'Low priority for regular checkups'}
//                 </p>
//               </div>

//               {/* Date Selection */}
//               <div style={dateSelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                   Select Date:
//                 </label>
//                 <div style={dateButtonsStyle}>
//                   {next7Days.map((day) => (
//                     <button
//                       key={day.date}
//                       onClick={() => setSelectedAppointmentDate(day.date)}
//                       style={dateButtonStyle(day.date === selectedAppointmentDate)}
//                       type="button"
//                     >
//                       <div style={dateDayStyle}>{day.day}</div>
//                       <div style={dateNumStyle}>{day.dateNum}</div>
//                       <div style={dateMonthStyle}>{day.month}</div>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Time Selection */}
//               {selectedAppointmentDate && (
//                 <div style={timeSelectionStyle}>
//                   <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                     Select Time Slot:
//                   </label>
//                   {availableTimeSlots.length === 0 ? (
//                     <div style={noSlotsStyle}>
//                       <p style={{ color: '#DC2626', margin: 0 }}>
//                         No available slots for {appointmentType} consultation on this date. Please select another date.
//                       </p>
//                     </div>
//                   ) : (
//                     <div style={timeSlotsGridStyle}>
//                       {availableTimeSlots.map((time) => (
//                         <button
//                           key={time}
//                           onClick={() => setSelectedAppointmentTime(time)}
//                           style={timeSlotButtonStyle(time === selectedAppointmentTime)}
//                           type="button"
//                         >
//                           {time}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Selected Details */}
//               {(selectedAppointmentDate || selectedAppointmentTime) && (
//                 <div style={selectedDetailsStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 0.75rem 0', fontSize: '1.1rem' }}>
//                     Appointment Details
//                   </h4>
                  
//                   {selectedAppointmentDate && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Date:</span>
//                       <span style={detailValueStyle}>
//                         {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
//                           weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
//                         })}
//                       </span>
//                     </div>
//                   )}
                  
//                   {selectedAppointmentTime && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Time:</span>
//                       <span style={detailValueStyle}>{selectedAppointmentTime}</span>
//                     </div>
//                   )}
                  
//                   {selectedPriority && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Priority:</span>
//                       <span style={detailValueStyle}>
//                         <PriorityBadge priority={selectedPriority} />
//                       </span>
//                     </div>
//                   )}
                  
//                   <div style={detailRowStyle}>
//                     <span style={detailLabelStyle}>Type:</span>
//                     <span style={detailValueStyle}>
//                       {appointmentType === 'home' ? 'Home Consultation' : 
//                        appointmentType === 'video' ? 'Video Consultation' : 'Clinic Visit'}
//                     </span>
//                   </div>
                  
//                   <div style={detailRowStyle}>
//                     <span style={detailLabelStyle}>Fee:</span>
//                     <span style={feeAmountStyle}>₹{fee}</span>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Confirmation Buttons Section */}
//           <div style={modalButtonsStyle}>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={cancelButtonStyle} 
//               type="button"
//             >
//               Cancel
//             </button>
//             <button 
//               onClick={handleConfirmAppointment} 
//               disabled={!selectedAppointmentDate || !selectedAppointmentTime || availableTimeSlots.length === 0}
//               style={confirmAppointmentButtonStyle} 
//               type="button"
//             >
//               {appointmentType === 'home' ? 'Book Home Consultation' : 
//                appointmentType === 'video' ? 'Book Video Consultation' : 'Book Appointment'}
//               <div style={{ fontSize: '0.9rem', marginTop: '0.25rem', fontWeight: 'normal' }}>
//                 Pay ₹{fee} to confirm
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Payment Modal
//   const PaymentModal = () => {
//     if (!showPaymentModal || !selectedDoctor || !pendingAppointment) return null;

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget && paymentStatus !== 'processing') {
//           setShowPaymentModal(false);
//         }
//       }}>
//         <div style={paymentModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={paymentModalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Complete Payment
//             </h3>
//             {paymentStatus !== 'processing' && (
//               <button 
//                 onClick={() => setShowPaymentModal(false)} 
//                 style={closeModalButtonStyle} 
//                 type="button"
//               >
//                 ×
//               </button>
//             )}
//           </div>

//           <div style={paymentContentStyle}>
//             {/* Payment Header */}
//             <div style={paymentHeaderStyle}>
//               <div style={paymentDoctorInfoStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
//                   Dr. {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty}
//                 </p>
//                 <div style={appointmentDetailsStyle}>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
//                       weekday: 'short', month: 'short', day: 'numeric' 
//                     })}
//                   </span>
//                   <span style={{ color: '#4F6F6B' }}> at </span>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {selectedAppointmentTime}
//                   </span>
//                 </div>
//                 <div style={{ marginTop: '0.25rem' }}>
//                   <span style={{ 
//                     backgroundColor: '#E0F2F1', 
//                     color: '#124441',
//                     padding: '0.25rem 0.5rem',
//                     borderRadius: '4px',
//                     fontSize: '0.8rem'
//                   }}>
//                     {appointmentType === 'home' ? 'Home Consultation' : 
//                      appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment'}
//                   </span>
//                 </div>
//                 {selectedPriority && (
//                   <div style={{ marginTop: '0.5rem' }}>
//                     <PriorityBadge priority={selectedPriority} />
//                   </div>
//                 )}
//               </div>
              
//               <div style={paymentAmountStyle}>
//                 <div style={amountLabelStyle}>Total Amount</div>
//                 <div style={amountValueStyle}>₹{paymentAmount}</div>
//               </div>
//             </div>

//             {/* Payment Status */}
//             {paymentStatus === 'processing' && (
//               <div style={processingContainerStyle}>
//                 <div style={loadingSpinnerStyle}></div>
//                 <p style={{ color: '#124441', margin: '1rem 0 0 0', fontWeight: '600' }}>
//                   Processing payment...
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'success' && (
//               <div style={successContainerStyle}>
//                 <div style={successIconStyle}>✓</div>
//                 <h4 style={{ color: '#059669', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Successful!
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Your appointment has been confirmed and is being processed.
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'failed' && (
//               <div style={failedContainerStyle}>
//                 <div style={failedIconStyle}>✕</div>
//                 <h4 style={{ color: '#DC2626', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Failed
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Please try again or use a different payment method.
//                 </p>
//               </div>
//             )}

//             {/* Payment Options */}
//             {paymentStatus === 'pending' && (
//               <>
//                 <div style={paymentOptionsStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem' }}>
//                     Choose Payment Method
//                   </h4>
                  
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     disabled={paymentLoading}
//                     style={razorpayButtonStyle}
//                     type="button"
//                   >
//                     <div style={paymentMethodIconStyle}>💳</div>
//                     <div>
//                       <div style={paymentMethodNameStyle}>Credit/Debit Card</div>
//                       <div style={paymentMethodDescStyle}>Pay with Razorpay</div>
//                     </div>
//                   </button>
//                 </div>

//                 <div style={securityInfoStyle}>
//                   <div style={secureBadgeStyle}>🔒</div>
//                   <span style={{ fontSize: '0.85rem', color: '#4F6F6B' }}>
//                     Secure payment powered by Razorpay
//                   </span>
//                 </div>
//               </>
//             )}

//             {/* Action Buttons */}
//             <div style={paymentButtonsStyle}>
//               {paymentStatus === 'pending' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     style={paymentConfirmButtonStyle(paymentLoading)}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     {paymentLoading ? 'Processing...' : `Pay ₹${paymentAmount}`}
//                   </button>
//                 </>
//               )}

//               {paymentStatus === 'success' && (
//                 <button 
//                   onClick={() => setShowPaymentModal(false)}
//                   style={paymentDoneButtonStyle}
//                   type="button"
//                 >
//                   Done
//                 </button>
//               )}

//               {paymentStatus === 'failed' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => {
//                       setPaymentStatus('pending');
//                       processPayment(pendingAppointment);
//                     }}
//                     style={paymentRetryButtonStyle}
//                     type="button"
//                   >
//                     Try Again
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Main render
//   return (
//     <div style={containerStyle}>
//       {/* Header Section */}
//       <div style={headerStyle}>
//         <div>
//           <h2 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>Book Consultation</h2>
//           <p style={{ color: '#4F6F6B', margin: 0 }}>
//             Find and book appointments with specialized doctors
//           </p>
//         </div>
//         <div style={headerButtonsStyle}>
//           <button 
//             onClick={() => setActiveView('appointments')}
//             style={backButtonStyle}
//             type="button"
//           >
//             ← Back to Appointments
//           </button>
//         </div>
//       </div>

//       {/* Search and Filter Section */}
//       <div style={searchSectionStyle}>
//         <div style={searchBoxContainerStyle}>
//           <input
//             type="text"
//             placeholder="Search for doctors or medical conditions..."
//             value={doctorSearchQuery}
//             onChange={(e) => setDoctorSearchQuery(e.target.value)}
//             style={searchInputStyle}
//           />
//         </div>
        
//         <div style={filterButtonsStyle}>
//           <button
//             onClick={() => {
//               setShowPediatricDoctors(!showPediatricDoctors);
//               setShowPregnancyDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPediatricDoctors)}
//             type="button"
//           >
//             👶 Pediatric
//           </button>
//           <button
//             onClick={() => {
//               setShowPregnancyDoctors(!showPregnancyDoctors);
//               setShowPediatricDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPregnancyDoctors)}
//             type="button"
//           >
//             🤰 Pregnancy
//           </button>
//           <button
//             onClick={() => {
//               setShowGeneralDoctors(!showGeneralDoctors);
//               setShowPediatricDoctors(false);
//               setShowPregnancyDoctors(false);
//             }}
//             style={filterButtonStyle(showGeneralDoctors)}
//             type="button"
//           >
//             🏥 General
//           </button>
//         </div>
//       </div>

//       {/* Doctors List */}
//       <div style={doctorsListStyle}>
//         {!showPediatricDoctors && !showPregnancyDoctors && !showGeneralDoctors && (
//           <div style={categorySectionStyle}>
//             <h3 style={{ color: '#124441', marginBottom: '1rem' }}>All Specialists</h3>
//             <p style={{ color: '#4F6F6B', marginBottom: '1rem' }}>
//               Please select a category above to view doctors
//             </p>
//           </div>
//         )}

//         {showPediatricDoctors && (
//           <div style={categorySectionStyle}>
//             <h3 style={{ color: '#124441', marginBottom: '1rem' }}>👶 Pediatric Specialists</h3>
//             {pediatricDoctors.map((doctor) => (
//               <DoctorCard 
//                 key={doctor.id}
//                 doctor={doctor}
//                 getAppointmentDetails={getAppointmentDetails}
//                 handleBookAppointmentClick={handleBookAppointmentClick}
//                 handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                 handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                 handleStartVideoCallClick={() => {}}
//               />
//             ))}
//           </div>
//         )}

//         {showPregnancyDoctors && (
//           <div style={categorySectionStyle}>
//             <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🤰 Pregnancy Specialists</h3>
//             {pregnancyDoctors.map((doctor) => (
//               <DoctorCard 
//                 key={doctor.id}
//                 doctor={doctor}
//                 getAppointmentDetails={getAppointmentDetails}
//                 handleBookAppointmentClick={handleBookAppointmentClick}
//                 handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                 handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                 handleStartVideoCallClick={() => {}}
//               />
//             ))}
//           </div>
//         )}

//         {showGeneralDoctors && (
//           <div style={categorySectionStyle}>
//             <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🏥 General Doctors</h3>
//             {generalDoctors.map((doctor) => (
//               <DoctorCard 
//                 key={doctor.id}
//                 doctor={doctor}
//                 getAppointmentDetails={getAppointmentDetails}
//                 handleBookAppointmentClick={handleBookAppointmentClick}
//                 handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                 handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                 handleStartVideoCallClick={() => {}}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Modals */}
//       <TimeSlotsModal />
//       <PaymentModal />

//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         @keyframes spin {
//           0% { transform: rotate(0deg); }
//           100% { transform: rotate(360deg); }
//         }
//       `}</style>
//     </div>
//   );
// };

// // Styles
// const containerStyle = {
//   maxWidth: '1200px',
//   margin: '0 auto',
//   padding: '1.5rem',
//   backgroundColor: '#FFFFFF',
//   minHeight: '100vh'
// };

// const headerStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '2rem',
//   marginTop: '125px',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const headerButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const backButtonStyle = {
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const searchSectionStyle = {
//   marginBottom: '2rem'
// };

// const searchBoxContainerStyle = {
//   position: 'relative',
//   marginBottom: '1rem'
// };

// const searchInputStyle = {
//   width: '100%',
//   padding: '1rem 1.5rem',
//   fontSize: '1rem',
//   border: '2px solid #E0F2F1',
//   borderRadius: '12px',
//   outline: 'none',
//   transition: 'border-color 0.3s ease',
//   ':focus': {
//     borderColor: '#009688'
//   }
// };

// const filterButtonsStyle = {
//   display: 'flex',
//   gap: '1rem',
//   flexWrap: 'wrap'
// };

// const filterButtonStyle = (isActive) => ({
//   backgroundColor: isActive ? '#009688' : '#E0F2F1',
//   color: isActive ? 'white' : '#4F6F6B',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: isActive ? '#00796B' : '#B2DFDB',
//     transform: 'translateY(-2px)'
//   }
// });

// const doctorsListStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   gap: '1.5rem'
// };

// const categorySectionStyle = {
//   backgroundColor: '#FFFFFF',
//   padding: '1.5rem',
//   borderRadius: '12px',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1'
// };

// // Doctor Card Styles
// const doctorCardStyle = {
//   backgroundColor: '#FFFFFF',
//   borderRadius: '12px',
//   padding: '1.5rem',
//   marginBottom: '1rem',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     boxShadow: '0 4px 12px rgba(18, 68, 65, 0.12)',
//     transform: 'translateY(-2px)'
//   }
// };

// const doctorCardHeaderStyle = {
//   display: 'flex',
//   alignItems: 'flex-start',
//   gap: '1rem',
//   marginBottom: '1rem'
// };

// const doctorAvatarStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '1.5rem',
//   fontWeight: '600'
// };

// const doctorBasicInfoStyle = {
//   flex: 1
// };

// const doctorDetailsStyle = {
//   marginBottom: '1rem'
// };

// const doctorMetaStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//   gap: '0.75rem',
//   marginTop: '1rem'
// };

// const metaItemStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.5rem'
// };

// const metaLabelStyle = {
//   color: '#009688',
//   fontSize: '1rem'
// };

// const metaValueStyle = {
//   color: '#4F6F6B',
//   fontSize: '0.9rem'
// };

// const doctorActionsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   flexWrap: 'wrap'
// };

// const bookButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const homeConsultButtonStyle = {
//   flex: 1,
//   backgroundColor: '#4DB6AC',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#26A69A',
//     transform: 'translateY(-2px)'
//   }
// };

// const videoButtonStyle = {
//   flex: 1,
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C',
//     transform: 'translateY(-2px)'
//   }
// };

// const bookedButtonStyle = {
//   flex: 1,
//   backgroundColor: '#E0F2F1',
//   color: '#4F6F6B',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'not-allowed',
//   fontSize: '0.9rem',
//   fontWeight: '600'
// };

// const appointmentStatusContainerStyle = {
//   marginTop: '1rem'
// };

// const appointmentBadgeStyle = {
//   backgroundColor: '#E0F2F1',
//   padding: '0.75rem',
//   borderRadius: '8px',
//   marginBottom: '0.5rem',
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center'
// };

// const startVideoButtonStyle = {
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.5rem 1rem',
//   borderRadius: '6px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.85rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C'
//   }
// };

// // Modal Styles
// const modalOverlayStyle = {
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: 'rgba(18, 68, 65, 0.7)',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
//   zIndex: 10000,
//   padding: '1rem',
//   animation: 'fadeIn 0.3s ease'
// };

// const timeSlotsModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '500px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const modalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const closeModalButtonStyle = {
//   backgroundColor: 'transparent',
//   border: 'none',
//   fontSize: '2rem',
//   color: '#4F6F6B',
//   cursor: 'pointer',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   borderRadius: '50%',
//   ':hover': {
//     backgroundColor: '#B2DFDB',
//     color: '#124441'
//   }
// };

// const modalContentStyle = {
//   padding: '1.5rem'
// };

// const doctorModalInfoStyle = {
//   marginBottom: '1.5rem'
// };

// const doctorModalHeaderStyle = {
//   marginBottom: '1.5rem'
// };

// const consultationFeeStyle = {
//   backgroundColor: '#E0F2F1',
//   color: '#124441',
//   padding: '0.5rem 1rem',
//   borderRadius: '8px',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   display: 'inline-block'
// };

// const prioritySelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const priorityButtonsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   marginBottom: '0.5rem'
// };

// const priorityButtonStyle = (isSelected) => ({
//   backgroundColor: 'transparent',
//   border: 'none',
//   cursor: 'pointer',
//   padding: 0,
//   ':hover': {
//     transform: 'translateY(-2px)'
//   },
//   opacity: isSelected ? 1 : 0.7
// });

// const dateSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const dateButtonsStyle = {
//   display: 'flex',
//   gap: '0.5rem',
//   overflowX: 'auto',
//   padding: '0.5rem 0'
// };

// const dateButtonStyle = (isSelected) => ({
//   backgroundColor: isSelected ? '#009688' : '#E0F2F1',
//   color: isSelected ? 'white' : '#4F6F6B',
//   border: `1px solid ${isSelected ? '#009688' : '#B2DFDB'}`,
//   borderRadius: '10px',
//   padding: '0.75rem',
//   minWidth: '70px',
//   cursor: 'pointer',
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: isSelected ? '#00796B' : '#B2DFDB'
//   }
// });

// const dateDayStyle = {
//   fontSize: '0.8rem',
//   fontWeight: '600',
//   marginBottom: '0.25rem'
// };

// const dateNumStyle = {
//   fontSize: '1.25rem',
//   fontWeight: '700',
//   marginBottom: '0.25rem'
// };

// const dateMonthStyle = {
//   fontSize: '0.8rem',
//   opacity: 0.8
// };

// const timeSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const timeSlotsGridStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
//   gap: '0.5rem'
// };

// const timeSlotButtonStyle = (isSelected) => ({
//   backgroundColor: isSelected ? '#009688' : '#E0F2F1',
//   color: isSelected ? 'white' : '#4F6F6B',
//   border: `1px solid ${isSelected ? '#009688' : '#B2DFDB'}`,
//   borderRadius: '8px',
//   padding: '0.75rem',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   textAlign: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: isSelected ? '#00796B' : '#B2DFDB'
//   }
// });

// const noSlotsStyle = {
//   backgroundColor: '#FEE2E2',
//   padding: '1rem',
//   borderRadius: '8px',
//   textAlign: 'center',
//   border: '1px solid #FECACA'
// };

// const selectedDetailsStyle = {
//   backgroundColor: '#E0F2F1',
//   padding: '1.25rem',
//   borderRadius: '12px',
//   marginTop: '1.5rem',
//   border: '1px solid #B2DFDB'
// };

// const detailRowStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '0.75rem'
// };

// const detailLabelStyle = {
//   color: '#4F6F6B',
//   fontSize: '0.9rem'
// };

// const detailValueStyle = {
//   color: '#124441',
//   fontWeight: '600',
//   fontSize: '0.9rem'
// };

// const feeAmountStyle = {
//   color: '#009688',
//   fontSize: '1.1rem',
//   fontWeight: '700'
// };

// const modalButtonsStyle = {
//   padding: '1.5rem',
//   display: 'flex',
//   gap: '1rem',
//   borderTop: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderBottomLeftRadius: '20px',
//   borderBottomRightRadius: '20px'
// };

// const cancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const confirmAppointmentButtonStyle = {
//   flex: 2,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   display: 'flex',
//   flexDirection: 'column',
//   justifyContent: 'center',
//   alignItems: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   },
//   ':disabled': {
//     backgroundColor: '#B2DFDB',
//     cursor: 'not-allowed',
//     transform: 'none'
//   }
// };

// // Payment Modal Styles
// const paymentModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '500px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const paymentModalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const paymentContentStyle = {
//   padding: '1.5rem'
// };

// const paymentHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'flex-start',
//   marginBottom: '2rem',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const paymentDoctorInfoStyle = {
//   flex: 1
// };

// const appointmentDetailsStyle = {
//   marginTop: '0.5rem',
//   fontSize: '0.9rem',
//   color: '#4F6F6B'
// };

// const paymentAmountStyle = {
//   textAlign: 'right'
// };

// const amountLabelStyle = {
//   fontSize: '0.9rem',
//   color: '#4F6F6B',
//   marginBottom: '0.25rem'
// };

// const amountValueStyle = {
//   fontSize: '1.8rem',
//   fontWeight: '700',
//   color: '#009688'
// };

// const processingContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem 0'
// };

// const loadingSpinnerStyle = {
//   width: '50px',
//   height: '50px',
//   border: '4px solid #f3f3f3',
//   borderTop: '4px solid #009688',
//   borderRadius: '50%',
//   animation: 'spin 1s linear infinite',
//   margin: '0 auto'
// };

// const successContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const successIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const failedContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#FEE2E2',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const failedIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#DC2626',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const paymentOptionsStyle = {
//   marginBottom: '1.5rem'
// };

// const razorpayButtonStyle = {
//   backgroundColor: '#E0F2F1',
//   border: '2px solid #B2DFDB',
//   borderRadius: '12px',
//   padding: '1rem',
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.75rem',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   textAlign: 'left',
//   width: '100%',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: '#B2DFDB'
//   }
// };

// const paymentMethodIconStyle = {
//   fontSize: '1.5rem',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center'
// };

// const paymentMethodNameStyle = {
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   color: '#124441'
// };

// const paymentMethodDescStyle = {
//   fontSize: '0.8rem',
//   color: '#4F6F6B',
//   marginTop: '0.25rem'
// };

// const securityInfoStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   gap: '0.5rem',
//   padding: '1rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '8px',
//   marginBottom: '1rem'
// };

// const secureBadgeStyle = {
//   fontSize: '1rem'
// };

// const paymentButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const paymentCancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const paymentConfirmButtonStyle = (isDisabled) => ({
//   flex: 1,
//   backgroundColor: isDisabled ? '#B2DFDB' : '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: isDisabled ? 'not-allowed' : 'pointer',
//   transition: 'all 0.3s ease',
//   opacity: isDisabled ? 0.7 : 1,
//   ':hover': !isDisabled ? {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   } : {}
// });

// const paymentDoneButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const paymentRetryButtonStyle = {
//   flex: 1,
//   backgroundColor: '#DC2626',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#B91C1C',
//     transform: 'translateY(-2px)'
//   }
// };
// export default ConsultationView;












// fetch the profilefrom doctor API done


// import React, { useState, useEffect } from 'react';

// // Priority Badge Component
// const PriorityBadge = ({ priority }) => {
//   const priorityConfig = {
//     'L1': { label: 'High Priority', color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { label: 'Medium Priority', color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { label: 'Low Priority', color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[priority] || priorityConfig['L2'];

//   return (
//     <div style={{
//       backgroundColor: config.bg,
//       color: config.color,
//       padding: '0.25rem 0.75rem',
//       borderRadius: '12px',
//       fontSize: '0.75rem',
//       fontWeight: '600',
//       display: 'inline-flex',
//       alignItems: 'center',
//       gap: '0.25rem',
//       border: `1px solid ${config.color}20`,
//       marginTop: '0.25rem'
//     }}>
//       <span>{config.icon}</span>
//       {config.label}
//     </div>
//   );
// };

// // Doctor Card Component
// const DoctorCard = ({ 
//   doctor, 
//   getAppointmentDetails, 
//   handleBookAppointmentClick, 
//   handleBookHomeConsultationClick,
//   handleBookVideoConsultationClick,
//   handleStartVideoCallClick
// }) => {
//   const clinicAppointment = getAppointmentDetails(doctor.id, 'clinic');
//   const homeAppointment = getAppointmentDetails(doctor.id, 'home');
//   const videoAppointment = getAppointmentDetails(doctor.id, 'video');
  
//   const priorityConfig = {
//     'L1': { color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[doctor.priority] || priorityConfig['L2'];

//   // Extract first letter for avatar
//   const getInitials = (name) => {
//     if (!name) return 'D';
//     const names = name.split(' ');
//     if (names.length > 1) {
//       return (names[0].charAt(0) + names[1].charAt(0)).toUpperCase();
//     }
//     return names[0].charAt(0).toUpperCase();
//   };

//   return (
//     <div style={doctorCardStyle}>
//       <div style={doctorCardHeaderStyle}>
//         <div style={doctorAvatarStyle}>
//           {getInitials(doctor.name)}
//         </div>
//         <div style={doctorBasicInfoStyle}>
//           <h4 style={{ color: '#124441', margin: '0 0 0.25rem 0' }}>
//             {doctor.name || 'Dr. Unknown'}
//           </h4>
//           <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//             {doctor.specialty} • {doctor.experience}
//           </p>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
//             <span style={{ color: '#f59e0b', fontWeight: '600' }}>★ {doctor.rating || 4.5}</span>
//             <span style={{ color: '#4F6F6B', fontSize: '0.85rem' }}>({doctor.patients || '100+'})</span>
//             <div style={{
//               backgroundColor: config.bg,
//               color: config.color,
//               padding: '0.1rem 0.5rem',
//               borderRadius: '10px',
//               fontSize: '0.75rem',
//               fontWeight: '600',
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: '0.2rem',
//               marginLeft: '0.5rem'
//             }}>
//               {config.icon} {doctor.priority}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div style={doctorDetailsStyle}>
//         <p style={{ color: '#4F6F6B', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
//           {doctor.description}
//         </p>
//         <div style={doctorMetaStyle}>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🏥</span>
//             <span style={metaValueStyle}>{doctor.hospital}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🗣️</span>
//             <span style={metaValueStyle}>{doctor.languages}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>💰</span>
//             <span style={metaValueStyle}>Clinic: ₹{doctor.consultationFee}</span>
//           </div>
//           {doctor.videoConsultFee && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🎥</span>
//               <span style={metaValueStyle}>Video: ₹{doctor.videoConsultFee}</span>
//             </div>
//           )}
//           {doctor.homeConsultation && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🏠</span>
//               <span style={metaValueStyle}>Home: ₹{doctor.homeConsultFee}</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <div style={doctorActionsStyle}>
//         {/* Clinic Appointment Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookAppointmentClick(doctor, 'clinic');
//           }}
//           style={clinicAppointment ? bookedButtonStyle : bookButtonStyle}
//           type="button"
//         >
//           {clinicAppointment ? '✓ Clinic Booked' : `Book Clinic (₹${doctor.consultationFee})`}
//         </button>
        
//         {/* Home Consultation Button */}
//         {doctor.homeConsultation && (
//           <button 
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               handleBookHomeConsultationClick(doctor);
//             }}
//             style={homeAppointment ? bookedButtonStyle : homeConsultButtonStyle}
//             type="button"
//           >
//             {homeAppointment ? '✓ Home Visit Booked' : `Book Home (₹${doctor.homeConsultFee})`}
//           </button>
//         )}
        
//         {/* Video Consultation Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookVideoConsultationClick(doctor);
//           }}
//           style={videoAppointment ? bookedButtonStyle : videoButtonStyle}
//           type="button"
//         >
//           {videoAppointment ? '✓ Video Booked' : `Book Video (₹${doctor.videoConsultFee || doctor.consultationFee})`}
//         </button>
//       </div>

//       {(clinicAppointment || homeAppointment || videoAppointment) && (
//         <div style={appointmentStatusContainerStyle}>
//           {clinicAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Clinic: {clinicAppointment.date} at {clinicAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {homeAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Home: {homeAppointment.date} at {homeAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {videoAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Video: {videoAppointment.date} at {videoAppointment.time}
//               </span>
//               <button 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   handleStartVideoCallClick(doctor);
//                 }}
//                 style={startVideoButtonStyle}
//                 type="button"
//               >
//                 Start Video Call
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const ConsultationView = ({
//   doctorSearchQuery,
//   setDoctorSearchQuery,
//   setActiveView,
//   handleBookAppointment,
//   userAppointments,
//   profile,
//   addNotification
// }) => {
//   // State
//   const [showTimeSlotsModal, setShowTimeSlotsModal] = useState(false);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [selectedAppointmentTime, setSelectedAppointmentTime] = useState('');
//   const [selectedAppointmentDate, setSelectedAppointmentDate] = useState('');
//   const [selectedPriority, setSelectedPriority] = useState('');
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [appointmentType, setAppointmentType] = useState('clinic');
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [paymentAmount, setPaymentAmount] = useState(0);
//   const [paymentStatus, setPaymentStatus] = useState('pending');
//   const [paymentId, setPaymentId] = useState('');
//   const [pendingAppointment, setPendingAppointment] = useState(null);
//   const [paymentLoading, setPaymentLoading] = useState(false);
//   const [razorpayLoaded, setRazorpayLoaded] = useState(false);
//   const [showPediatricDoctors, setShowPediatricDoctors] = useState(false);
//   const [showPregnancyDoctors, setShowPregnancyDoctors] = useState(false);
//   const [showGeneralDoctors, setShowGeneralDoctors] = useState(false);
//   const [bookedAppointments, setBookedAppointments] = useState([]);
//   const [doctorsData, setDoctorsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // API Endpoint
//   const PROFILE_API = "http://127.0.0.1:8000/api/doctor/api/profiles/";

//   // Effects
//   useEffect(() => {
//     if (userAppointments) setBookedAppointments(userAppointments);
//   }, [userAppointments]);

//   // Fetch doctors from API
//   useEffect(() => {
//     const fetchDoctors = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         console.log('Fetching doctors from:', PROFILE_API);
//         const response = await fetch(PROFILE_API);
        
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const data = await response.json();
//         console.log('API Response:', data);
        
//         // Transform API data to match our structure
//         const transformedDoctors = data.map((doctor, index) => {
//           console.log('Processing doctor:', doctor);
          
//           // Extract doctor name properly - check multiple possible fields
//           const doctorName = doctor.name || 
//                             doctor.full_name || 
//                             doctor.doctor_name || 
//                             `Dr. Doctor ${index + 1}`;
          
//           // Extract specialty properly
//           const specialty = doctor.specialty || 
//                            doctor.specialization || 
//                            doctor.category || 
//                            'General';
          
//           // Extract hospital/clinic
//           const hospital = doctor.hospital || 
//                           doctor.clinic || 
//                           doctor.organization || 
//                           'Healthcare Center';
          
//           // Extract languages
//           const languages = doctor.languages || 
//                            doctor.spoken_languages || 
//                            'English, Hindi';
          
//           // Extract description
//           const description = doctor.description || 
//                             doctor.bio || 
//                             doctor.about || 
//                             `${specialty} specialist with extensive experience`;
          
//           // Extract experience
//           const experience = doctor.experience || 
//                            doctor.years_of_experience || 
//                            `${Math.floor(Math.random() * 20) + 5} years`;
          
//           // Extract consultation fees
//           const consultationFee = doctor.consultation_fee || 
//                                 doctor.fee || 
//                                 doctor.clinic_fee || 
//                                 '800';
          
//           const videoConsultFee = doctor.video_consult_fee || 
//                                  doctor.video_fee || 
//                                  '500';
          
//           const homeConsultFee = doctor.home_consult_fee || 
//                                 doctor.home_visit_fee || 
//                                 '1200';
          
//           // Determine doctor category based on specialty
//           const specialtyLower = specialty.toLowerCase();
//           const isPediatric = specialtyLower.includes('pediatric') || 
//                              specialtyLower.includes('child') ||
//                              doctor.category?.toLowerCase() === 'pediatric';
          
//           const isPregnancy = specialtyLower.includes('obstetric') || 
//                              specialtyLower.includes('gynecology') || 
//                              specialtyLower.includes('pregnancy') ||
//                              specialtyLower.includes('maternity') ||
//                              doctor.category?.toLowerCase() === 'pregnancy';
          
//           const isGeneral = !isPediatric && !isPregnancy;
          
//           // Generate ID
//           const categoryPrefix = isPediatric ? 'ped_' : isPregnancy ? 'preg_' : 'gen_';
          
//           // Generate time slots
//           const generateTimeSlots = () => {
//             const slots = [];
//             const startHour = 9;
//             const endHour = 17;
            
//             for (let i = startHour; i <= endHour; i += 2) {
//               const hour = i % 12 || 12;
//               const period = i < 12 ? 'AM' : 'PM';
//               slots.push(`${hour}:00 ${period}`);
//             }
//             return slots;
//           };

//           return {
//             id: doctor.id || `${categoryPrefix}${index + 1}`,
//             name: doctorName.startsWith('Dr. ') ? doctorName : `Dr. ${doctorName}`,
//             specialty: specialty,
//             experience: experience,
//             languages: languages,
//             consultationFee: consultationFee,
//             videoConsultFee: videoConsultFee,
//             homeConsultFee: homeConsultFee,
//             availableSlots: doctor.available_slots || doctor.time_slots || generateTimeSlots(),
//             rating: doctor.rating || parseFloat((Math.random() * 1 + 4).toFixed(1)),
//             patients: doctor.patients_count || 
//                      doctor.total_patients || 
//                      `${Math.floor(Math.random() * 10) + 1}k+`,
//             description: description,
//             hospital: hospital,
//             isPediatric: isPediatric,
//             isPregnancy: isPregnancy,
//             isGeneral: isGeneral,
//             homeConsultation: doctor.home_consultation !== false,
//             videoConsultation: doctor.video_consultation !== false,
//             priority: doctor.priority || (isPediatric || isPregnancy ? 'L1' : 'L2'),
//             keywords: doctor.keywords || doctor.tags || [specialty.toLowerCase()],
//             email: doctor.email,
//             phone: doctor.phone,
//             address: doctor.address,
//             qualifications: doctor.qualifications,
//             image: doctor.image || doctor.profile_picture
//           };
//         });
        
//         console.log('Transformed doctors:', transformedDoctors);
//         setDoctorsData(transformedDoctors);
//       } catch (err) {
//         console.error('Error fetching doctors:', err);
//         setError(`Failed to load doctors: ${err.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDoctors();
//   }, []);

//   // Initialize Razorpay
//   useEffect(() => {
//     const initializeRazorpay = async () => {
//       const isLoaded = await loadRazorpayScript();
//       setRazorpayLoaded(isLoaded);
//       if (!isLoaded && addNotification) {
//         addNotification('Payment Error', 'Payment service is not available. Please try again.', 'error');
//       }
//     };
//     initializeRazorpay();
//   }, [addNotification]);

//   // Load Razorpay Script
//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (window.Razorpay) {
//         resolve(true);
//         return;
//       }
//       const script = document.createElement('script');
//       script.src = 'https://checkout.razorpay.com/v1/checkout.js';
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   // Filter doctors by category
//   const pediatricDoctors = doctorsData.filter(doctor => doctor.isPediatric);
//   const pregnancyDoctors = doctorsData.filter(doctor => doctor.isPregnancy);
//   const generalDoctors = doctorsData.filter(doctor => doctor.isGeneral);

//   // Filter doctors by search query
//   const filteredPediatricDoctors = pediatricDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   const filteredPregnancyDoctors = pregnancyDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   const filteredGeneralDoctors = generalDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   // Helper Functions
//   const getAppointmentDetails = (doctorId, type) => {
//     return bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.status === 'confirmed' && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime) > new Date()
//     );
//   };

//   const convertTo24Hour = (time12h) => {
//     if (!time12h) return '';
//     const [time, modifier] = time12h.split(' ');
//     let [hours, minutes] = time.split(':');
    
//     if (hours === '12') {
//       hours = '00';
//     }
    
//     if (modifier === 'PM') {
//       hours = parseInt(hours, 10) + 12;
//     }
    
//     return `${hours.toString().padStart(2, '0')}:${minutes}`;
//   };

//   const isTimeSlotAvailable = (doctorId, date, time, type) => {
//     const appointmentDateTime = new Date(date + 'T' + convertTo24Hour(time));
    
//     const existingAppointment = bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime).getTime() === appointmentDateTime.getTime() &&
//       appt.status === 'confirmed'
//     );
    
//     return !existingAppointment;
//   };

//   const handleBookAppointmentClick = (doctor, type = 'clinic') => {
//     setSelectedDoctor(doctor);
//     setAppointmentType(type);
//     setSelectedPriority('');
//     setSelectedAppointmentDate('');
//     setSelectedAppointmentTime('');
//     setShowTimeSlotsModal(true);
//   };

//   const handleBookHomeConsultationClick = (doctor) => {
//     if (!doctor.homeConsultation) {
//       alert(`Dr. ${doctor.name} does not offer home consultation services. Please book a clinic appointment.`);
//       handleBookAppointmentClick(doctor, 'clinic');
//       return;
//     }
//     handleBookAppointmentClick(doctor, 'home');
//   };

//   const handleBookVideoConsultationClick = (doctor) => {
//     handleBookAppointmentClick(doctor, 'video');
//   };

//   const handleStartVideoCallClick = (doctor) => {
//     alert(`Starting video call with Dr. ${doctor.name}...`);
//     // In a real app, this would connect to a video call service
//   };

//   const handleConfirmAppointment = () => {
//     if (!selectedDoctor || !selectedAppointmentDate || !selectedAppointmentTime) {
//       alert('Please select date and time');
//       return;
//     }

//     // Check if time slot is available
//     if (!isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, selectedAppointmentTime, appointmentType)) {
//       alert('This time slot is already booked. Please choose another time.');
//       return;
//     }

//     const fee = appointmentType === 'home' 
//       ? parseInt(selectedDoctor.homeConsultFee || selectedDoctor.consultationFee)
//       : appointmentType === 'video'
//       ? parseInt(selectedDoctor.videoConsultFee || selectedDoctor.consultationFee)
//       : parseInt(selectedDoctor.consultationFee);

//     const newAppointment = {
//       doctorId: selectedDoctor.id,
//       doctorName: selectedDoctor.name,
//       doctorSpecialty: selectedDoctor.specialty,
//       date: selectedAppointmentDate,
//       time: selectedAppointmentTime,
//       status: 'pending',
//       priority: selectedPriority || selectedDoctor.priority || 'L2',
//       type: appointmentType,
//       fee: fee,
//       id: `appt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
//       category: selectedDoctor.isPediatric ? 'Pediatric' : 
//                 selectedDoctor.isPregnancy ? 'Pregnancy' : 
//                 selectedDoctor.isGeneral ? 'General' : 'General',
//       hospital: selectedDoctor.hospital,
//       doctorExperience: selectedDoctor.experience,
//       appointmentDateTime: new Date(selectedAppointmentDate + 'T' + convertTo24Hour(selectedAppointmentTime)).toISOString(),
//       paymentRequired: true,
//       createdAt: new Date().toISOString()
//     };

//     setPaymentAmount(fee);
//     setPendingAppointment(newAppointment);
//     setShowTimeSlotsModal(false);
//     setShowPaymentModal(true);
//   };

//   const processPayment = async (appointmentDetails) => {
//     if (!razorpayLoaded) {
//       alert('Payment system is loading, please try again in a moment.');
//       return false;
//     }

//     setPaymentLoading(true);
//     setPaymentStatus('processing');

//     try {
//       const options = {
//         key: 'rzp_test_1DP5mmOlF5G5ag',
//         amount: paymentAmount * 100,
//         currency: 'INR',
//         name: 'QuickMed Healthcare',
//         description: `${appointmentType === 'video' ? 'Video' : appointmentType === 'home' ? 'Home' : 'Clinic'} Consultation with Dr. ${selectedDoctor.name}`,
//         handler: (response) => handlePaymentSuccess(response, appointmentDetails),
//         prefill: {
//           name: profile?.fullName || 'Patient',
//           email: profile?.email || 'patient@example.com',
//           contact: profile?.phone || '9999999999'
//         },
//         theme: { color: '#009688' },
//         modal: {
//           ondismiss: () => {
//             setPaymentLoading(false);
//             setPaymentStatus('failed');
//             setTimeout(() => {
//               alert('Payment was cancelled. Please try again.');
//             }, 500);
//           }
//         }
//       };

//       const razorpayInstance = new window.Razorpay(options);
//       razorpayInstance.open();
//       return true;
//     } catch (error) {
//       console.error('Error initiating payment:', error);
//       setPaymentLoading(false);
//       setPaymentStatus('failed');
//       alert('Payment failed to initialize. Please try again.');
//       return false;
//     }
//   };

//   const handlePaymentSuccess = async (paymentResponse, appointmentDetails) => {
//     try {
//       setPaymentId(paymentResponse.razorpay_payment_id);
//       setPaymentStatus('success');
      
//       await verifyPayment(paymentResponse);
      
//       setTimeout(() => {
//         completeAppointmentBooking(appointmentDetails);
//       }, 1500);
//     } catch (error) {
//       console.error('Payment verification failed:', error);
//       setPaymentStatus('failed');
//       alert('Payment verification failed. Please contact support.');
//     }
//   };

//   const verifyPayment = () => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve({ success: true });
//       }, 2000);
//     });
//   };

//   const completeAppointmentBooking = (appointmentDetails) => {
//     const appointmentWithPayment = {
//       ...appointmentDetails,
//       status: 'confirmed',
//       payment: {
//         status: 'completed',
//         amount: paymentAmount,
//         paymentId: paymentId,
//         timestamp: new Date().toISOString(),
//         method: 'Razorpay'
//       }
//     };

//     // Handle booking through parent function
//     handleBookAppointment(appointmentWithPayment);
    
//     // Also update local state
//     setBookedAppointments(prev => [...prev, appointmentWithPayment]);
    
//     setShowPaymentModal(false);
//     setSelectedDoctor(null);
    
//     setTimeout(() => {
//       const appointmentTypeText = 
//         appointmentType === 'home' ? 'Home Consultation' : 
//         appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment';
      
//       alert(`✅ Payment Successful!\n\n${appointmentTypeText} booked successfully with Dr. ${appointmentWithPayment.doctorName}!\n\nPayment Amount: ₹${paymentAmount}\nDate: ${new Date(appointmentWithPayment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\nTime: ${appointmentWithPayment.time}\n\nYour appointment has been confirmed!`);
      
//       if (addNotification) {
//         addNotification(
//           'Appointment Confirmed',
//           `Your ${appointmentType} appointment with Dr. ${appointmentWithPayment.doctorName} has been confirmed.`,
//           'appointment'
//         );
//       }
//     }, 100);
//   };

//   // Appointment Booking Modal
//   const TimeSlotsModal = () => {
//     if (!showTimeSlotsModal || !selectedDoctor) return null;

//     const fee = appointmentType === 'home' 
//       ? selectedDoctor.homeConsultFee 
//       : appointmentType === 'video'
//       ? selectedDoctor.videoConsultFee
//       : selectedDoctor.consultationFee;

//     // Generate next 7 days
//     const next7Days = Array.from({ length: 7 }, (_, i) => {
//       const date = new Date();
//       date.setDate(date.getDate() + i);
//       return {
//         date: date.toISOString().split('T')[0],
//         day: date.toLocaleDateString('en-US', { weekday: 'short' }),
//         dateNum: date.getDate(),
//         month: date.toLocaleDateString('en-US', { month: 'short' })
//       };
//     });

//     const getAvailableTimeSlots = () => {
//       return selectedDoctor.availableSlots.filter(time => 
//         isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, time, appointmentType)
//       );
//     };

//     const availableTimeSlots = selectedAppointmentDate ? getAvailableTimeSlots() : [];

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget) {
//           setShowTimeSlotsModal(false);
//         }
//       }}>
//         <div style={timeSlotsModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={modalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Book {appointmentType === 'home' ? 'Home Consultation' : 
//                     appointmentType === 'video' ? 'Video Consultation' : 'Appointment'}
//             </h3>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={closeModalButtonStyle} 
//               type="button"
//             >
//               ×
//             </button>
//           </div>

//           <div style={modalContentStyle}>
//             {/* Doctor Info */}
//             <div style={doctorModalInfoStyle}>
//               <div style={doctorModalHeaderStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
//                   Dr. {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty} • {selectedDoctor.experience} experience
//                 </p>
//                 <div style={{ marginTop: '0.5rem' }}>
//                   <span style={consultationFeeStyle}>
//                     Fee: ₹{fee}
//                     {appointmentType === 'home' && ' (Home Consultation)'}
//                     {appointmentType === 'video' && ' (Video Consultation)'}
//                   </span>
//                 </div>
//               </div>

//               {/* Priority Selection */}
//               <div style={prioritySelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                   Select Priority Level:
//                 </label>
//                 <div style={priorityButtonsStyle}>
//                   {['L1', 'L2', 'L3'].map((priority) => (
//                     <button
//                       key={priority}
//                       onClick={() => setSelectedPriority(priority)}
//                       style={priorityButtonStyle(priority === selectedPriority)}
//                       type="button"
//                     >
//                       <PriorityBadge priority={priority} />
//                     </button>
//                   ))}
//                 </div>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.8rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
//                   {selectedPriority === 'L1' && 'High priority for emergency/urgent cases'}
//                   {selectedPriority === 'L2' && 'Medium priority for routine consultations'}
//                   {selectedPriority === 'L3' && 'Low priority for regular checkups'}
//                 </p>
//               </div>

//               {/* Date Selection */}
//               <div style={dateSelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                   Select Date:
//                 </label>
//                 <div style={dateButtonsStyle}>
//                   {next7Days.map((day) => (
//                     <button
//                       key={day.date}
//                       onClick={() => setSelectedAppointmentDate(day.date)}
//                       style={dateButtonStyle(day.date === selectedAppointmentDate)}
//                       type="button"
//                     >
//                       <div style={dateDayStyle}>{day.day}</div>
//                       <div style={dateNumStyle}>{day.dateNum}</div>
//                       <div style={dateMonthStyle}>{day.month}</div>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Time Selection */}
//               {selectedAppointmentDate && (
//                 <div style={timeSelectionStyle}>
//                   <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
//                     Select Time Slot:
//                   </label>
//                   {availableTimeSlots.length === 0 ? (
//                     <div style={noSlotsStyle}>
//                       <p style={{ color: '#DC2626', margin: 0 }}>
//                         No available slots for {appointmentType} consultation on this date. Please select another date.
//                       </p>
//                     </div>
//                   ) : (
//                     <div style={timeSlotsGridStyle}>
//                       {availableTimeSlots.map((time) => (
//                         <button
//                           key={time}
//                           onClick={() => setSelectedAppointmentTime(time)}
//                           style={timeSlotButtonStyle(time === selectedAppointmentTime)}
//                           type="button"
//                         >
//                           {time}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Selected Details */}
//               {(selectedAppointmentDate || selectedAppointmentTime) && (
//                 <div style={selectedDetailsStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 0.75rem 0', fontSize: '1.1rem' }}>
//                     Appointment Details
//                   </h4>
                  
//                   {selectedAppointmentDate && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Date:</span>
//                       <span style={detailValueStyle}>
//                         {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
//                           weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
//                         })}
//                       </span>
//                     </div>
//                   )}
                  
//                   {selectedAppointmentTime && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Time:</span>
//                       <span style={detailValueStyle}>{selectedAppointmentTime}</span>
//                     </div>
//                   )}
                  
//                   {selectedPriority && (
//                     <div style={detailRowStyle}>
//                       <span style={detailLabelStyle}>Priority:</span>
//                       <span style={detailValueStyle}>
//                         <PriorityBadge priority={selectedPriority} />
//                       </span>
//                     </div>
//                   )}
                  
//                   <div style={detailRowStyle}>
//                     <span style={detailLabelStyle}>Type:</span>
//                     <span style={detailValueStyle}>
//                       {appointmentType === 'home' ? 'Home Consultation' : 
//                        appointmentType === 'video' ? 'Video Consultation' : 'Clinic Visit'}
//                     </span>
//                   </div>
                  
//                   <div style={detailRowStyle}>
//                     <span style={detailLabelStyle}>Fee:</span>
//                     <span style={feeAmountStyle}>₹{fee}</span>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Confirmation Buttons Section */}
//           <div style={modalButtonsStyle}>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={cancelButtonStyle} 
//               type="button"
//             >
//               Cancel
//             </button>
//             <button 
//               onClick={handleConfirmAppointment} 
//               disabled={!selectedAppointmentDate || !selectedAppointmentTime || availableTimeSlots.length === 0}
//               style={confirmAppointmentButtonStyle} 
//               type="button"
//             >
//               {appointmentType === 'home' ? 'Book Home Consultation' : 
//                appointmentType === 'video' ? 'Book Video Consultation' : 'Book Appointment'}
//               <div style={{ fontSize: '0.9rem', marginTop: '0.25rem', fontWeight: 'normal' }}>
//                 Pay ₹{fee} to confirm
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Payment Modal
//   const PaymentModal = () => {
//     if (!showPaymentModal || !selectedDoctor || !pendingAppointment) return null;

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget && paymentStatus !== 'processing') {
//           setShowPaymentModal(false);
//         }
//       }}>
//         <div style={paymentModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={paymentModalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Complete Payment
//             </h3>
//             {paymentStatus !== 'processing' && (
//               <button 
//                 onClick={() => setShowPaymentModal(false)} 
//                 style={closeModalButtonStyle} 
//                 type="button"
//               >
//                 ×
//               </button>
//             )}
//           </div>

//           <div style={paymentContentStyle}>
//             {/* Payment Header */}
//             <div style={paymentHeaderStyle}>
//               <div style={paymentDoctorInfoStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
//                   Dr. {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty}
//                 </p>
//                 <div style={appointmentDetailsStyle}>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
//                       weekday: 'short', month: 'short', day: 'numeric' 
//                     })}
//                   </span>
//                   <span style={{ color: '#4F6F6B' }}> at </span>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {selectedAppointmentTime}
//                   </span>
//                 </div>
//                 <div style={{ marginTop: '0.25rem' }}>
//                   <span style={{ 
//                     backgroundColor: '#E0F2F1', 
//                     color: '#124441',
//                     padding: '0.25rem 0.5rem',
//                     borderRadius: '4px',
//                     fontSize: '0.8rem'
//                   }}>
//                     {appointmentType === 'home' ? 'Home Consultation' : 
//                      appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment'}
//                   </span>
//                 </div>
//                 {selectedPriority && (
//                   <div style={{ marginTop: '0.5rem' }}>
//                     <PriorityBadge priority={selectedPriority} />
//                   </div>
//                 )}
//               </div>
              
//               <div style={paymentAmountStyle}>
//                 <div style={amountLabelStyle}>Total Amount</div>
//                 <div style={amountValueStyle}>₹{paymentAmount}</div>
//               </div>
//             </div>

//             {/* Payment Status */}
//             {paymentStatus === 'processing' && (
//               <div style={processingContainerStyle}>
//                 <div style={loadingSpinnerStyle}></div>
//                 <p style={{ color: '#124441', margin: '1rem 0 0 0', fontWeight: '600' }}>
//                   Processing payment...
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'success' && (
//               <div style={successContainerStyle}>
//                 <div style={successIconStyle}>✓</div>
//                 <h4 style={{ color: '#059669', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Successful!
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Your appointment has been confirmed and is being processed.
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'failed' && (
//               <div style={failedContainerStyle}>
//                 <div style={failedIconStyle}>✕</div>
//                 <h4 style={{ color: '#DC2626', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Failed
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Please try again or use a different payment method.
//                 </p>
//               </div>
//             )}

//             {/* Payment Options */}
//             {paymentStatus === 'pending' && (
//               <>
//                 <div style={paymentOptionsStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem' }}>
//                     Choose Payment Method
//                   </h4>
                  
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     disabled={paymentLoading}
//                     style={razorpayButtonStyle}
//                     type="button"
//                   >
//                     <div style={paymentMethodIconStyle}>💳</div>
//                     <div>
//                       <div style={paymentMethodNameStyle}>Credit/Debit Card</div>
//                       <div style={paymentMethodDescStyle}>Pay with Razorpay</div>
//                     </div>
//                   </button>
//                 </div>

//                 <div style={securityInfoStyle}>
//                   <div style={secureBadgeStyle}>🔒</div>
//                   <span style={{ fontSize: '0.85rem', color: '#4F6F6B' }}>
//                     Secure payment powered by Razorpay
//                   </span>
//                 </div>
//               </>
//             )}

//             {/* Action Buttons */}
//             <div style={paymentButtonsStyle}>
//               {paymentStatus === 'pending' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     style={paymentConfirmButtonStyle(paymentLoading)}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     {paymentLoading ? 'Processing...' : `Pay ₹${paymentAmount}`}
//                   </button>
//                 </>
//               )}

//               {paymentStatus === 'success' && (
//                 <button 
//                   onClick={() => setShowPaymentModal(false)}
//                   style={paymentDoneButtonStyle}
//                   type="button"
//                 >
//                   Done
//                 </button>
//               )}

//               {paymentStatus === 'failed' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => {
//                       setPaymentStatus('pending');
//                       processPayment(pendingAppointment);
//                     }}
//                     style={paymentRetryButtonStyle}
//                     type="button"
//                   >
//                     Try Again
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Main render
//   return (
//     <div style={containerStyle}>
//       {/* Header Section */}
//       <div style={headerStyle}>
//         <div>
//           <h2 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>Book Consultation</h2>
//           <p style={{ color: '#4F6F6B', margin: 0 }}>
//             Find and book appointments with specialized doctors
//           </p>
//         </div>
//         <div style={headerButtonsStyle}>
//           <button 
//             onClick={() => setActiveView('appointments')}
//             style={backButtonStyle}
//             type="button"
//           >
//             ← Back to Appointments
//           </button>
//         </div>
//       </div>

//       {/* Search and Filter Section */}
//       <div style={searchSectionStyle}>
//         <div style={searchBoxContainerStyle}>
//           <input
//             type="text"
//             placeholder="Search for doctors or medical conditions..."
//             value={doctorSearchQuery}
//             onChange={(e) => setDoctorSearchQuery(e.target.value)}
//             style={searchInputStyle}
//           />
//         </div>
        
//         <div style={filterButtonsStyle}>
//           <button
//             onClick={() => {
//               setShowPediatricDoctors(!showPediatricDoctors);
//               setShowPregnancyDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPediatricDoctors)}
//             type="button"
//           >
//             👶 Pediatric
//           </button>
//           <button
//             onClick={() => {
//               setShowPregnancyDoctors(!showPregnancyDoctors);
//               setShowPediatricDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPregnancyDoctors)}
//             type="button"
//           >
//             🤰 Pregnancy
//           </button>
//           <button
//             onClick={() => {
//               setShowGeneralDoctors(!showGeneralDoctors);
//               setShowPediatricDoctors(false);
//               setShowPregnancyDoctors(false);
//             }}
//             style={filterButtonStyle(showGeneralDoctors)}
//             type="button"
//           >
//             🏥 General
//           </button>
//         </div>
//       </div>

//       {/* Loading and Error States */}
//       {loading && (
//         <div style={loadingContainerStyle}>
//           <div style={loadingSpinnerStyle}></div>
//           <p style={{ color: '#124441', marginTop: '1rem' }}>Loading doctors...</p>
//         </div>
//       )}

//       {error && (
//         <div style={errorContainerStyle}>
//           <p style={{ color: '#DC2626' }}>{error}</p>
//           <button 
//             onClick={() => window.location.reload()} 
//             style={retryButtonStyle}
//             type="button"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Doctors List */}
//       {!loading && !error && (
//         <div style={doctorsListStyle}>
//           {!showPediatricDoctors && !showPregnancyDoctors && !showGeneralDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>All Specialists</h3>
//               <p style={{ color: '#4F6F6B', marginBottom: '1rem' }}>
//                 Please select a category above to view doctors
//               </p>
//             </div>
//           )}

//           {showPediatricDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>👶 Pediatric Specialists ({filteredPediatricDoctors.length})</h3>
//               {filteredPediatricDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No pediatric doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredPediatricDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}

//           {showPregnancyDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🤰 Pregnancy Specialists ({filteredPregnancyDoctors.length})</h3>
//               {filteredPregnancyDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No pregnancy doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredPregnancyDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}

//           {showGeneralDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🏥 General Doctors ({filteredGeneralDoctors.length})</h3>
//               {filteredGeneralDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No general doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredGeneralDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Modals */}
//       <TimeSlotsModal />
//       <PaymentModal />

//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         @keyframes spin {
//           0% { transform: rotate(0deg); }
//           100% { transform: rotate(360deg); }
//         }
//       `}</style>
//     </div>
//   );
// };

// // New Styles for Loading and Error States
// const loadingContainerStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
//   padding: '4rem',
//   backgroundColor: '#FFFFFF',
//   borderRadius: '12px',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1',
//   marginTop: '2rem'
// };

// const errorContainerStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
//   padding: '3rem',
//   backgroundColor: '#FEE2E2',
//   borderRadius: '12px',
//   border: '1px solid #FECACA',
//   marginTop: '2rem',
//   textAlign: 'center'
// };

// const retryButtonStyle = {
//   backgroundColor: '#DC2626',
//   color: 'white',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   marginTop: '1rem',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#B91C1C',
//     transform: 'translateY(-2px)'
//   }
// };

// // Existing Styles (keep all your existing styles below)
// const containerStyle = {
//   maxWidth: '1200px',
//   margin: '0 auto',
//   padding: '1.5rem',
//   backgroundColor: '#FFFFFF',
//   minHeight: '100vh'
// };

// const headerStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '2rem',
//   marginTop: '125px',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const headerButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const backButtonStyle = {
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const searchSectionStyle = {
//   marginBottom: '2rem'
// };

// const searchBoxContainerStyle = {
//   position: 'relative',
//   marginBottom: '1rem'
// };

// const searchInputStyle = {
//   width: '100%',
//   padding: '1rem 1.5rem',
//   fontSize: '1rem',
//   border: '2px solid #E0F2F1',
//   borderRadius: '12px',
//   outline: 'none',
//   transition: 'border-color 0.3s ease',
//   ':focus': {
//     borderColor: '#009688'
//   }
// };

// const filterButtonsStyle = {
//   display: 'flex',
//   gap: '1rem',
//   flexWrap: 'wrap'
// };

// const filterButtonStyle = (isActive) => ({
//   backgroundColor: isActive ? '#009688' : '#E0F2F1',
//   color: isActive ? 'white' : '#4F6F6B',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: isActive ? '#00796B' : '#B2DFDB',
//     transform: 'translateY(-2px)'
//   }
// });

// const doctorsListStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   gap: '1.5rem'
// };

// const categorySectionStyle = {
//   backgroundColor: '#FFFFFF',
//   padding: '1.5rem',
//   borderRadius: '12px',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1'
// };

// // Doctor Card Styles
// const doctorCardStyle = {
//   backgroundColor: '#FFFFFF',
//   borderRadius: '12px',
//   padding: '1.5rem',
//   marginBottom: '1rem',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     boxShadow: '0 4px 12px rgba(18, 68, 65, 0.12)',
//     transform: 'translateY(-2px)'
//   }
// };

// const doctorCardHeaderStyle = {
//   display: 'flex',
//   alignItems: 'flex-start',
//   gap: '1rem',
//   marginBottom: '1rem'
// };

// const doctorAvatarStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '1.5rem',
//   fontWeight: '600'
// };

// const doctorBasicInfoStyle = {
//   flex: 1
// };

// const doctorDetailsStyle = {
//   marginBottom: '1rem'
// };

// const doctorMetaStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//   gap: '0.75rem',
//   marginTop: '1rem'
// };

// const metaItemStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.5rem'
// };

// const metaLabelStyle = {
//   color: '#009688',
//   fontSize: '1rem'
// };

// const metaValueStyle = {
//   color: '#4F6F6B',
//   fontSize: '0.9rem'
// };

// const doctorActionsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   flexWrap: 'wrap'
// };

// const bookButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const homeConsultButtonStyle = {
//   flex: 1,
//   backgroundColor: '#4DB6AC',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#26A69A',
//     transform: 'translateY(-2px)'
//   }
// };

// const videoButtonStyle = {
//   flex: 1,
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C',
//     transform: 'translateY(-2px)'
//   }
// };

// const bookedButtonStyle = {
//   flex: 1,
//   backgroundColor: '#E0F2F1',
//   color: '#4F6F6B',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'not-allowed',
//   fontSize: '0.9rem',
//   fontWeight: '600'
// };

// const appointmentStatusContainerStyle = {
//   marginTop: '1rem'
// };

// const appointmentBadgeStyle = {
//   backgroundColor: '#E0F2F1',
//   padding: '0.75rem',
//   borderRadius: '8px',
//   marginBottom: '0.5rem',
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center'
// };

// const startVideoButtonStyle = {
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.5rem 1rem',
//   borderRadius: '6px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.85rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C'
//   }
// };

// // Modal Styles
// const modalOverlayStyle = {
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: 'rgba(18, 68, 65, 0.7)',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
//   zIndex: 10000,
//   padding: '1rem',
//   animation: 'fadeIn 0.3s ease'
// };

// const timeSlotsModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '500px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const modalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const closeModalButtonStyle = {
//   backgroundColor: 'transparent',
//   border: 'none',
//   fontSize: '2rem',
//   color: '#4F6F6B',
//   cursor: 'pointer',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   borderRadius: '50%',
//   ':hover': {
//     backgroundColor: '#B2DFDB',
//     color: '#124441'
//   }
// };

// const modalContentStyle = {
//   padding: '1.5rem'
// };

// const doctorModalInfoStyle = {
//   marginBottom: '1.5rem'
// };

// const doctorModalHeaderStyle = {
//   marginBottom: '1.5rem'
// };

// const consultationFeeStyle = {
//   backgroundColor: '#E0F2F1',
//   color: '#124441',
//   padding: '0.5rem 1rem',
//   borderRadius: '8px',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   display: 'inline-block'
// };

// const prioritySelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const priorityButtonsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   marginBottom: '0.5rem'
// };

// const priorityButtonStyle = (isSelected) => ({
//   backgroundColor: 'transparent',
//   border: 'none',
//   cursor: 'pointer',
//   padding: 0,
//   ':hover': {
//     transform: 'translateY(-2px)'
//   },
//   opacity: isSelected ? 1 : 0.7
// });

// const dateSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const dateButtonsStyle = {
//   display: 'flex',
//   gap: '0.5rem',
//   overflowX: 'auto',
//   padding: '0.5rem 0'
// };

// const dateButtonStyle = (isSelected) => ({
//   backgroundColor: isSelected ? '#009688' : '#E0F2F1',
//   color: isSelected ? 'white' : '#4F6F6B',
//   border: `1px solid ${isSelected ? '#009688' : '#B2DFDB'}`,
//   borderRadius: '10px',
//   padding: '0.75rem',
//   minWidth: '70px',
//   cursor: 'pointer',
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: isSelected ? '#00796B' : '#B2DFDB'
//   }
// });

// const dateDayStyle = {
//   fontSize: '0.8rem',
//   fontWeight: '600',
//   marginBottom: '0.25rem'
// };

// const dateNumStyle = {
//   fontSize: '1.25rem',
//   fontWeight: '700',
//   marginBottom: '0.25rem'
// };

// const dateMonthStyle = {
//   fontSize: '0.8rem',
//   opacity: 0.8
// };

// const timeSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const timeSlotsGridStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
//   gap: '0.5rem'
// };

// const timeSlotButtonStyle = (isSelected) => ({
//   backgroundColor: isSelected ? '#009688' : '#E0F2F1',
//   color: isSelected ? 'white' : '#4F6F6B',
//   border: `1px solid ${isSelected ? '#009688' : '#B2DFDB'}`,
//   borderRadius: '8px',
//   padding: '0.75rem',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   textAlign: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: isSelected ? '#00796B' : '#B2DFDB'
//   }
// });

// const noSlotsStyle = {
//   backgroundColor: '#FEE2E2',
//   padding: '1rem',
//   borderRadius: '8px',
//   textAlign: 'center',
//   border: '1px solid #FECACA'
// };

// const selectedDetailsStyle = {
//   backgroundColor: '#E0F2F1',
//   padding: '1.25rem',
//   borderRadius: '12px',
//   marginTop: '1.5rem',
//   border: '1px solid #B2DFDB'
// };

// const detailRowStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '0.75rem'
// };

// const detailLabelStyle = {
//   color: '#4F6F6B',
//   fontSize: '0.9rem'
// };

// const detailValueStyle = {
//   color: '#124441',
//   fontWeight: '600',
//   fontSize: '0.9rem'
// };

// const feeAmountStyle = {
//   color: '#009688',
//   fontSize: '1.1rem',
//   fontWeight: '700'
// };

// const modalButtonsStyle = {
//   padding: '1.5rem',
//   display: 'flex',
//   gap: '1rem',
//   borderTop: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderBottomLeftRadius: '20px',
//   borderBottomRightRadius: '20px'
// };

// const cancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const confirmAppointmentButtonStyle = {
//   flex: 2,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   display: 'flex',
//   flexDirection: 'column',
//   justifyContent: 'center',
//   alignItems: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   },
//   ':disabled': {
//     backgroundColor: '#B2DFDB',
//     cursor: 'not-allowed',
//     transform: 'none'
//   }
// };

// // Payment Modal Styles
// const paymentModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '500px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const paymentModalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const paymentContentStyle = {
//   padding: '1.5rem'
// };

// const paymentHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'flex-start',
//   marginBottom: '2rem',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const paymentDoctorInfoStyle = {
//   flex: 1
// };

// const appointmentDetailsStyle = {
//   marginTop: '0.5rem',
//   fontSize: '0.9rem',
//   color: '#4F6F6B'
// };

// const paymentAmountStyle = {
//   textAlign: 'right'
// };

// const amountLabelStyle = {
//   fontSize: '0.9rem',
//   color: '#4F6F6B',
//   marginBottom: '0.25rem'
// };

// const amountValueStyle = {
//   fontSize: '1.8rem',
//   fontWeight: '700',
//   color: '#009688'
// };

// const processingContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem 0'
// };

// const loadingSpinnerStyle = {
//   width: '50px',
//   height: '50px',
//   border: '4px solid #f3f3f3',
//   borderTop: '4px solid #009688',
//   borderRadius: '50%',
//   animation: 'spin 1s linear infinite',
//   margin: '0 auto'
// };

// const successContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const successIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const failedContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#FEE2E2',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const failedIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#DC2626',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const paymentOptionsStyle = {
//   marginBottom: '1.5rem'
// };

// const razorpayButtonStyle = {
//   backgroundColor: '#E0F2F1',
//   border: '2px solid #B2DFDB',
//   borderRadius: '12px',
//   padding: '1rem',
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.75rem',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   textAlign: 'left',
//   width: '100%',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: '#B2DFDB'
//   }
// };

// const paymentMethodIconStyle = {
//   fontSize: '1.5rem',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center'
// };

// const paymentMethodNameStyle = {
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   color: '#124441'
// };

// const paymentMethodDescStyle = {
//   fontSize: '0.8rem',
//   color: '#4F6F6B',
//   marginTop: '0.25rem'
// };

// const securityInfoStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   gap: '0.5rem',
//   padding: '1rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '8px',
//   marginBottom: '1rem'
// };

// const secureBadgeStyle = {
//   fontSize: '1rem'
// };

// const paymentButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const paymentCancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const paymentConfirmButtonStyle = (isDisabled) => ({
//   flex: 1,
//   backgroundColor: isDisabled ? '#B2DFDB' : '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: isDisabled ? 'not-allowed' : 'pointer',
//   transition: 'all 0.3s ease',
//   opacity: isDisabled ? 0.7 : 1,
//   ':hover': !isDisabled ? {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   } : {}
// });

// const paymentDoneButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const paymentRetryButtonStyle = {
//   flex: 1,
//   backgroundColor: '#DC2626',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#B91C1C',
//     transform: 'translateY(-2px)'
//   }
// };

// export default ConsultationView;













// this code is add the doctor and fee at appointment ok

// import React, { useState, useEffect } from 'react';

// // Priority Badge Component
// const PriorityBadge = ({ priority }) => {
//   const priorityConfig = {
//     'L1': { label: 'High Priority', color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { label: 'Medium Priority', color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { label: 'Low Priority', color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[priority] || priorityConfig['L2'];

//   return (
//     <div style={{
//       backgroundColor: config.bg,
//       color: config.color,
//       padding: '0.25rem 0.75rem',
//       borderRadius: '12px',
//       fontSize: '0.75rem',
//       fontWeight: '600',
//       display: 'inline-flex',
//       alignItems: 'center',
//       gap: '0.25rem',
//       border: `1px solid ${config.color}20`,
//       marginTop: '0.25rem'
//     }}>
//       <span>{config.icon}</span>
//       {config.label}
//     </div>
//   );
// };

// // Doctor Card Component
// const DoctorCard = ({ 
//   doctor, 
//   getAppointmentDetails, 
//   handleBookAppointmentClick, 
//   handleBookHomeConsultationClick,
//   handleBookVideoConsultationClick,
//   handleStartVideoCallClick
// }) => {
//   const clinicAppointment = getAppointmentDetails(doctor.id, 'clinic');
//   const homeAppointment = getAppointmentDetails(doctor.id, 'home');
//   const videoAppointment = getAppointmentDetails(doctor.id, 'video');
  
//   const priorityConfig = {
//     'L1': { color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
//     'L2': { color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
//     'L3': { color: '#059669', bg: '#D1FAE5', icon: '✅' }
//   };

//   const config = priorityConfig[doctor.priority] || priorityConfig['L2'];

//   // Extract first letter for avatar
//   const getInitials = (name) => {
//     if (!name) return 'D';
//     const names = name.split(' ');
//     if (names.length > 1) {
//       return (names[0].charAt(0) + names[1].charAt(0)).toUpperCase();
//     }
//     return names[0].charAt(0).toUpperCase();
//   };

//   return (
//     <div style={doctorCardStyle}>
//       <div style={doctorCardHeaderStyle}>
//         <div style={doctorAvatarStyle}>
//           {getInitials(doctor.name)}
//         </div>
//         <div style={doctorBasicInfoStyle}>
//           <h4 style={{ color: '#124441', margin: '0 0 0.25rem 0' }}>
//             {doctor.name || 'Dr. Unknown'}
//           </h4>
//           <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//             {doctor.specialty} • {doctor.experience}
//           </p>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
//             <span style={{ color: '#f59e0b', fontWeight: '600' }}>★ {doctor.rating || 4.5}</span>
//             <span style={{ color: '#4F6F6B', fontSize: '0.85rem' }}>({doctor.patients || '100+'})</span>
//             <div style={{
//               backgroundColor: config.bg,
//               color: config.color,
//               padding: '0.1rem 0.5rem',
//               borderRadius: '10px',
//               fontSize: '0.75rem',
//               fontWeight: '600',
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: '0.2rem',
//               marginLeft: '0.5rem'
//             }}>
//               {config.icon} {doctor.priority}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div style={doctorDetailsStyle}>
//         <p style={{ color: '#4F6F6B', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
//           {doctor.description}
//         </p>
//         <div style={doctorMetaStyle}>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🏥</span>
//             <span style={metaValueStyle}>{doctor.hospital}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>🗣️</span>
//             <span style={metaValueStyle}>{doctor.languages}</span>
//           </div>
//           <div style={metaItemStyle}>
//             <span style={metaLabelStyle}>💰</span>
//             <span style={metaValueStyle}>Clinic: ₹{doctor.consultationFee}</span>
//           </div>
//           {doctor.videoConsultFee && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🎥</span>
//               <span style={metaValueStyle}>Video: ₹{doctor.videoConsultFee}</span>
//             </div>
//           )}
//           {doctor.homeConsultation && (
//             <div style={metaItemStyle}>
//               <span style={metaLabelStyle}>🏠</span>
//               <span style={metaValueStyle}>Home: ₹{doctor.homeConsultFee}</span>
//             </div>
//           )}
//         </div>
//       </div>

//       <div style={doctorActionsStyle}>
//         {/* Clinic Appointment Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookAppointmentClick(doctor, 'clinic');
//           }}
//           style={clinicAppointment ? bookedButtonStyle : bookButtonStyle}
//           type="button"
//         >
//           {clinicAppointment ? '✓ Clinic Booked' : `Book Clinic (₹${doctor.consultationFee})`}
//         </button>
        
//         {/* Home Consultation Button */}
//         {doctor.homeConsultation && (
//           <button 
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               handleBookHomeConsultationClick(doctor);
//             }}
//             style={homeAppointment ? bookedButtonStyle : homeConsultButtonStyle}
//             type="button"
//           >
//             {homeAppointment ? '✓ Home Visit Booked' : `Book Home (₹${doctor.homeConsultFee})`}
//           </button>
//         )}
        
//         {/* Video Consultation Button */}
//         <button 
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             handleBookVideoConsultationClick(doctor);
//           }}
//           style={videoAppointment ? bookedButtonStyle : videoButtonStyle}
//           type="button"
//         >
//           {videoAppointment ? '✓ Video Booked' : `Book Video (₹${doctor.videoConsultFee || doctor.consultationFee})`}
//         </button>
//       </div>

//       {(clinicAppointment || homeAppointment || videoAppointment) && (
//         <div style={appointmentStatusContainerStyle}>
//           {clinicAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Clinic: {clinicAppointment.date} at {clinicAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {homeAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Home: {homeAppointment.date} at {homeAppointment.time}
//               </span>
//             </div>
//           )}
          
//           {videoAppointment && (
//             <div style={appointmentBadgeStyle}>
//               <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
//                 ✓ Video: {videoAppointment.date} at {videoAppointment.time}
//               </span>
//               <button 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   handleStartVideoCallClick(doctor);
//                 }}
//                 style={startVideoButtonStyle}
//                 type="button"
//               >
//                 Start Video Call
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const ConsultationView = ({
//   doctorSearchQuery,
//   setDoctorSearchQuery,
//   setActiveView,
//   handleBookAppointment,
//   userAppointments,
//   profile,
//   addNotification
// }) => {
//   // State
//   const [showTimeSlotsModal, setShowTimeSlotsModal] = useState(false);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [selectedAppointmentTime, setSelectedAppointmentTime] = useState('');
//   const [selectedAppointmentDate, setSelectedAppointmentDate] = useState('');
//   const [selectedPriority, setSelectedPriority] = useState('');
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [appointmentType, setAppointmentType] = useState('clinic');
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [paymentAmount, setPaymentAmount] = useState(0);
//   const [paymentStatus, setPaymentStatus] = useState('pending');
//   const [paymentId, setPaymentId] = useState('');
//   const [pendingAppointment, setPendingAppointment] = useState(null);
//   const [paymentLoading, setPaymentLoading] = useState(false);
//   const [razorpayLoaded, setRazorpayLoaded] = useState(false);
//   const [showPediatricDoctors, setShowPediatricDoctors] = useState(false);
//   const [showPregnancyDoctors, setShowPregnancyDoctors] = useState(false);
//   const [showGeneralDoctors, setShowGeneralDoctors] = useState(false);
//   const [bookedAppointments, setBookedAppointments] = useState([]);
//   const [doctorsData, setDoctorsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // API Endpoint
//   const PROFILE_API = "http://127.0.0.1:8000/api/doctor/api/profiles/";

//   // Effects
//   useEffect(() => {
//     if (userAppointments) setBookedAppointments(userAppointments);
//   }, [userAppointments]);

//   // Fetch doctors from API
//   useEffect(() => {
//     const fetchDoctors = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         console.log('Fetching doctors from:', PROFILE_API);
//         const response = await fetch(PROFILE_API);
        
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const data = await response.json();
//         console.log('API Response:', data);
        
//         // Transform API data to match our structure
//         const transformedDoctors = data.map((doctor, index) => {
//           console.log('Processing doctor:', doctor);
          
//           // Extract doctor name properly - check multiple possible fields
//           const doctorName = doctor.name || 
//                             doctor.full_name || 
//                             doctor.doctor_name || 
//                             `Dr. Doctor ${index + 1}`;
          
//           // Extract specialty properly
//           const specialty = doctor.specialty || 
//                            doctor.specialization || 
//                            doctor.category || 
//                            'General';
          
//           // Extract hospital/clinic
//           const hospital = doctor.hospital || 
//                           doctor.clinic || 
//                           doctor.organization || 
//                           'Healthcare Center';
          
//           // Extract languages
//           const languages = doctor.languages || 
//                            doctor.spoken_languages || 
//                            'English, Hindi';
          
//           // Extract description
//           const description = doctor.description || 
//                             doctor.bio || 
//                             doctor.about || 
//                             `${specialty} specialist with extensive experience`;
          
//           // Extract experience
//           const experience = doctor.experience || 
//                            doctor.years_of_experience || 
//                            `${Math.floor(Math.random() * 20) + 5} years`;
          
//           // Extract consultation fees
//           const consultationFee = doctor.consultation_fee || 
//                                 doctor.fee || 
//                                 doctor.clinic_fee || 
//                                 '800';
          
//           const videoConsultFee = doctor.video_consult_fee || 
//                                  doctor.video_fee || 
//                                  '500';
          
//           const homeConsultFee = doctor.home_consult_fee || 
//                                 doctor.home_visit_fee || 
//                                 '1200';
          
//           // Determine doctor category based on specialty
//           const specialtyLower = specialty.toLowerCase();
//           const isPediatric = specialtyLower.includes('pediatric') || 
//                              specialtyLower.includes('child') ||
//                              doctor.category?.toLowerCase() === 'pediatric';
          
//           const isPregnancy = specialtyLower.includes('obstetric') || 
//                              specialtyLower.includes('gynecology') || 
//                              specialtyLower.includes('pregnancy') ||
//                              specialtyLower.includes('maternity') ||
//                              doctor.category?.toLowerCase() === 'pregnancy';
          
//           const isGeneral = !isPediatric && !isPregnancy;
          
//           // Generate ID
//           const categoryPrefix = isPediatric ? 'ped_' : isPregnancy ? 'preg_' : 'gen_';
          
//           // Generate time slots
//           const generateTimeSlots = () => {
//             const slots = [];
//             const startHour = 9;
//             const endHour = 17;
            
//             for (let i = startHour; i <= endHour; i += 2) {
//               const hour = i % 12 || 12;
//               const period = i < 12 ? 'AM' : 'PM';
//               slots.push(`${hour}:00 ${period}`);
//             }
//             return slots;
//           };

//           return {
//             id: doctor.id || `${categoryPrefix}${index + 1}`,
//             name: doctorName.startsWith('Dr. ') ? doctorName : `Dr. ${doctorName}`,
//             specialty: specialty,
//             experience: experience,
//             languages: languages,
//             consultationFee: consultationFee,
//             videoConsultFee: videoConsultFee,
//             homeConsultFee: homeConsultFee,
//             availableSlots: doctor.available_slots || doctor.time_slots || generateTimeSlots(),
//             rating: doctor.rating || parseFloat((Math.random() * 1 + 4).toFixed(1)),
//             patients: doctor.patients_count || 
//                      doctor.total_patients || 
//                      `${Math.floor(Math.random() * 10) + 1}k+`,
//             description: description,
//             hospital: hospital,
//             isPediatric: isPediatric,
//             isPregnancy: isPregnancy,
//             isGeneral: isGeneral,
//             homeConsultation: doctor.home_consultation !== false,
//             videoConsultation: doctor.video_consultation !== false,
//             priority: doctor.priority || (isPediatric || isPregnancy ? 'L1' : 'L2'),
//             keywords: doctor.keywords || doctor.tags || [specialty.toLowerCase()],
//             email: doctor.email,
//             phone: doctor.phone,
//             address: doctor.address,
//             qualifications: doctor.qualifications,
//             image: doctor.image || doctor.profile_picture
//           };
//         });
        
//         console.log('Transformed doctors:', transformedDoctors);
//         setDoctorsData(transformedDoctors);
//       } catch (err) {
//         console.error('Error fetching doctors:', err);
//         setError(`Failed to load doctors: ${err.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDoctors();
//   }, []);

//   // Initialize Razorpay
//   useEffect(() => {
//     const initializeRazorpay = async () => {
//       const isLoaded = await loadRazorpayScript();
//       setRazorpayLoaded(isLoaded);
//       if (!isLoaded && addNotification) {
//         addNotification('Payment Error', 'Payment service is not available. Please try again.', 'error');
//       }
//     };
//     initializeRazorpay();
//   }, [addNotification]);

//   // Load Razorpay Script
//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (window.Razorpay) {
//         resolve(true);
//         return;
//       }
//       const script = document.createElement('script');
//       script.src = 'https://checkout.razorpay.com/v1/checkout.js';
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   // Filter doctors by category
//   const pediatricDoctors = doctorsData.filter(doctor => doctor.isPediatric);
//   const pregnancyDoctors = doctorsData.filter(doctor => doctor.isPregnancy);
//   const generalDoctors = doctorsData.filter(doctor => doctor.isGeneral);

//   // Filter doctors by search query
//   const filteredPediatricDoctors = pediatricDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   const filteredPregnancyDoctors = pregnancyDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   const filteredGeneralDoctors = generalDoctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
//     (doctor.keywords && doctor.keywords.some(keyword => 
//       keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
//     ))
//   );

//   // Helper Functions
//   const getAppointmentDetails = (doctorId, type) => {
//     return bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.status === 'confirmed' && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime) > new Date()
//     );
//   };

//   const convertTo24Hour = (time12h) => {
//     if (!time12h) return '';
//     const [time, modifier] = time12h.split(' ');
//     let [hours, minutes] = time.split(':');
    
//     if (hours === '12') {
//       hours = '00';
//     }
    
//     if (modifier === 'PM') {
//       hours = parseInt(hours, 10) + 12;
//     }
    
//     return `${hours.toString().padStart(2, '0')}:${minutes}`;
//   };

//   const isTimeSlotAvailable = (doctorId, date, time, type) => {
//     const appointmentDateTime = new Date(date + 'T' + convertTo24Hour(time));
    
//     const existingAppointment = bookedAppointments.find(appt => 
//       appt.doctorId === doctorId && 
//       appt.type === type &&
//       new Date(appt.appointmentDateTime).getTime() === appointmentDateTime.getTime() &&
//       appt.status === 'confirmed'
//     );
    
//     return !existingAppointment;
//   };

//   const handleBookAppointmentClick = (doctor, type = 'clinic') => {
//     setSelectedDoctor(doctor);
//     setAppointmentType(type);
//     setSelectedPriority('');
//     setSelectedAppointmentDate('');
//     setSelectedAppointmentTime('');
//     setShowTimeSlotsModal(true);
//   };

//   const handleBookHomeConsultationClick = (doctor) => {
//     if (!doctor.homeConsultation) {
//       alert(`Dr. ${doctor.name} does not offer home consultation services. Please book a clinic appointment.`);
//       handleBookAppointmentClick(doctor, 'clinic');
//       return;
//     }
//     handleBookAppointmentClick(doctor, 'home');
//   };

//   const handleBookVideoConsultationClick = (doctor) => {
//     handleBookAppointmentClick(doctor, 'video');
//   };

//   const handleStartVideoCallClick = (doctor) => {
//     alert(`Starting video call with Dr. ${doctor.name}...`);
//     // In a real app, this would connect to a video call service
//   };

//   const handleConfirmAppointment = () => {
//     if (!selectedDoctor || !selectedAppointmentDate || !selectedAppointmentTime) {
//       alert('Please select date and time');
//       return;
//     }

//     // Check if time slot is available
//     if (!isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, selectedAppointmentTime, appointmentType)) {
//       alert('This time slot is already booked. Please choose another time.');
//       return;
//     }

//     const fee = appointmentType === 'home' 
//       ? parseInt(selectedDoctor.homeConsultFee || selectedDoctor.consultationFee)
//       : appointmentType === 'video'
//       ? parseInt(selectedDoctor.videoConsultFee || selectedDoctor.consultationFee)
//       : parseInt(selectedDoctor.consultationFee);

//     const newAppointment = {
//       doctorId: selectedDoctor.id,
//       doctorName: selectedDoctor.name,
//       doctorSpecialty: selectedDoctor.specialty,
//       date: selectedAppointmentDate,
//       time: selectedAppointmentTime,
//       status: 'pending',
//       priority: selectedPriority || selectedDoctor.priority || 'L2',
//       type: appointmentType,
//       fee: fee,
//       id: `appt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
//       category: selectedDoctor.isPediatric ? 'Pediatric' : 
//                 selectedDoctor.isPregnancy ? 'Pregnancy' : 
//                 selectedDoctor.isGeneral ? 'General' : 'General',
//       hospital: selectedDoctor.hospital,
//       doctorExperience: selectedDoctor.experience,
//       appointmentDateTime: new Date(selectedAppointmentDate + 'T' + convertTo24Hour(selectedAppointmentTime)).toISOString(),
//       paymentRequired: true,
//       createdAt: new Date().toISOString()
//     };

//     setPaymentAmount(fee);
//     setPendingAppointment(newAppointment);
//     setShowTimeSlotsModal(false);
//     setShowPaymentModal(true);
//   };

//   const processPayment = async (appointmentDetails) => {
//     if (!razorpayLoaded) {
//       alert('Payment system is loading, please try again in a moment.');
//       return false;
//     }

//     setPaymentLoading(true);
//     setPaymentStatus('processing');

//     try {
//       const options = {
//         key: 'rzp_test_1DP5mmOlF5G5ag',
//         amount: paymentAmount * 100,
//         currency: 'INR',
//         name: 'QuickMed Healthcare',
//         description: `${appointmentType === 'video' ? 'Video' : appointmentType === 'home' ? 'Home' : 'Clinic'} Consultation with Dr. ${selectedDoctor.name}`,
//         handler: (response) => handlePaymentSuccess(response, appointmentDetails),
//         prefill: {
//           name: profile?.fullName || 'Patient',
//           email: profile?.email || 'patient@example.com',
//           contact: profile?.phone || '9999999999'
//         },
//         theme: { color: '#009688' },
//         modal: {
//           ondismiss: () => {
//             setPaymentLoading(false);
//             setPaymentStatus('failed');
//             setTimeout(() => {
//               alert('Payment was cancelled. Please try again.');
//             }, 500);
//           }
//         }
//       };

//       const razorpayInstance = new window.Razorpay(options);
//       razorpayInstance.open();
//       return true;
//     } catch (error) {
//       console.error('Error initiating payment:', error);
//       setPaymentLoading(false);
//       setPaymentStatus('failed');
//       alert('Payment failed to initialize. Please try again.');
//       return false;
//     }
//   };

//   const handlePaymentSuccess = async (paymentResponse, appointmentDetails) => {
//     try {
//       setPaymentId(paymentResponse.razorpay_payment_id);
//       setPaymentStatus('success');
      
//       await verifyPayment(paymentResponse);
      
//       setTimeout(() => {
//         completeAppointmentBooking(appointmentDetails);
//       }, 1500);
//     } catch (error) {
//       console.error('Payment verification failed:', error);
//       setPaymentStatus('failed');
//       alert('Payment verification failed. Please contact support.');
//     }
//   };

//   const verifyPayment = () => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve({ success: true });
//       }, 2000);
//     });
//   };

//   const completeAppointmentBooking = (appointmentDetails) => {
//     const appointmentWithPayment = {
//       ...appointmentDetails,
//       status: 'confirmed',
//       payment: {
//         status: 'completed',
//         amount: paymentAmount,
//         paymentId: paymentId,
//         timestamp: new Date().toISOString(),
//         method: 'Razorpay'
//       }
//     };

//     // Handle booking through parent function
//     handleBookAppointment(appointmentWithPayment);
    
//     // Also update local state
//     setBookedAppointments(prev => [...prev, appointmentWithPayment]);
    
//     setShowPaymentModal(false);
//     setSelectedDoctor(null);
    
//     setTimeout(() => {
//       const appointmentTypeText = 
//         appointmentType === 'home' ? 'Home Consultation' : 
//         appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment';
      
//       alert(`✅ Payment Successful!\n\n${appointmentTypeText} booked successfully with Dr. ${appointmentWithPayment.doctorName}!\n\nPayment Amount: ₹${paymentAmount}\nDate: ${new Date(appointmentWithPayment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\nTime: ${appointmentWithPayment.time}\n\nYour appointment has been confirmed!`);
      
//       if (addNotification) {
//         addNotification(
//           'Appointment Confirmed',
//           `Your ${appointmentType} appointment with Dr. ${appointmentWithPayment.doctorName} has been confirmed.`,
//           'appointment'
//         );
//       }
//     }, 100);
//   };

//   // Appointment Booking Modal
//   const TimeSlotsModal = () => {
//     if (!showTimeSlotsModal || !selectedDoctor) return null;

//     const fee = appointmentType === 'home' 
//       ? selectedDoctor.homeConsultFee 
//       : appointmentType === 'video'
//       ? selectedDoctor.videoConsultFee
//       : selectedDoctor.consultationFee;

//     // Generate next 7 days starting from tomorrow
//     const next7Days = Array.from({ length: 7 }, (_, i) => {
//       const date = new Date();
//       date.setDate(date.getDate() + i + 1); // Start from tomorrow
//       return {
//         date: date.toISOString().split('T')[0],
//         day: date.toLocaleDateString('en-US', { weekday: 'short' }),
//         dateNum: date.getDate(),
//         month: date.toLocaleDateString('en-US', { month: 'short' })
//       };
//     });

//     const getAvailableTimeSlots = () => {
//       return selectedDoctor.availableSlots.filter(time => 
//         isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, time, appointmentType)
//       );
//     };

//     const availableTimeSlots = selectedAppointmentDate ? getAvailableTimeSlots() : [];

//     // Get formatted date for display
//     const getFormattedDate = () => {
//       if (!selectedAppointmentDate) return '';
//       const date = new Date(selectedAppointmentDate);
//       return date.toLocaleDateString('en-US', { 
//         weekday: 'long', 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric' 
//       });
//     };

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget) {
//           setShowTimeSlotsModal(false);
//         }
//       }}>
//         <div style={timeSlotsModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={modalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Book {appointmentType === 'home' ? 'Home Consultation' : 
//                     appointmentType === 'video' ? 'Video Consultation' : 'Appointment'}
//             </h3>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={closeModalButtonStyle} 
//               type="button"
//             >
//               ×
//             </button>
//           </div>

//           <div style={modalContentStyle}>
//             {/* Doctor Info */}
//             <div style={doctorModalInfoStyle}>
//               <div style={doctorModalHeaderStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>
//                   {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty} • {selectedDoctor.experience}
//                 </p>
//                 <div style={{ marginTop: '0.5rem' }}>
//                   <span style={consultationFeeStyle}>
//                     Fee: ₹{fee}
//                   </span>
//                 </div>
//               </div>

//               {/* Priority Selection */}
//               <div style={prioritySelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>
//                   Select Priority Level:
//                 </label>
//                 <div style={priorityButtonsStyle}>
//                   <button
//                     onClick={() => setSelectedPriority('L1')}
//                     style={{
//                       ...priorityButtonStyle,
//                       backgroundColor: selectedPriority === 'L1' ? '#FEE2E2' : '#FFFFFF',
//                       border: `2px solid ${selectedPriority === 'L1' ? '#DC2626' : '#E5E7EB'}`,
//                       color: selectedPriority === 'L1' ? '#DC2626' : '#4F6F6B'
//                     }}
//                     type="button"
//                     onMouseEnter={(e) => {
//                       if (selectedPriority !== 'L1') {
//                         e.currentTarget.style.backgroundColor = '#FEE2E2';
//                         e.currentTarget.style.borderColor = '#DC2626';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       if (selectedPriority !== 'L1') {
//                         e.currentTarget.style.backgroundColor = '#FFFFFF';
//                         e.currentTarget.style.borderColor = '#E5E7EB';
//                       }
//                     }}
//                   >
//                     <span style={{ marginRight: '0.25rem' }}>⚠️</span>
//                     High Priority
//                   </button>
                  
//                   <button
//                     onClick={() => setSelectedPriority('L2')}
//                     style={{
//                       ...priorityButtonStyle,
//                       backgroundColor: selectedPriority === 'L2' ? '#FEF3C7' : '#FFFFFF',
//                       border: `2px solid ${selectedPriority === 'L2' ? '#D97706' : '#E5E7EB'}`,
//                       color: selectedPriority === 'L2' ? '#D97706' : '#4F6F6B'
//                     }}
//                     type="button"
//                     onMouseEnter={(e) => {
//                       if (selectedPriority !== 'L2') {
//                         e.currentTarget.style.backgroundColor = '#FEF3C7';
//                         e.currentTarget.style.borderColor = '#D97706';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       if (selectedPriority !== 'L2') {
//                         e.currentTarget.style.backgroundColor = '#FFFFFF';
//                         e.currentTarget.style.borderColor = '#E5E7EB';
//                       }
//                     }}
//                   >
//                     <span style={{ marginRight: '0.25rem' }}>⏰</span>
//                     Medium Priority
//                   </button>
                  
//                   <button
//                     onClick={() => setSelectedPriority('L3')}
//                     style={{
//                       ...priorityButtonStyle,
//                       backgroundColor: selectedPriority === 'L3' ? '#D1FAE5' : '#FFFFFF',
//                       border: `2px solid ${selectedPriority === 'L3' ? '#059669' : '#E5E7EB'}`,
//                       color: selectedPriority === 'L3' ? '#059669' : '#4F6F6B'
//                     }}
//                     type="button"
//                     onMouseEnter={(e) => {
//                       if (selectedPriority !== 'L3') {
//                         e.currentTarget.style.backgroundColor = '#D1FAE5';
//                         e.currentTarget.style.borderColor = '#059669';
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       if (selectedPriority !== 'L3') {
//                         e.currentTarget.style.backgroundColor = '#FFFFFF';
//                         e.currentTarget.style.borderColor = '#E5E7EB';
//                       }
//                     }}
//                   >
//                     <span style={{ marginRight: '0.25rem' }}>✅</span>
//                     Low Priority
//                   </button>
//                 </div>
//               </div>

//               {/* Date Selection */}
//               <div style={dateSelectionStyle}>
//                 <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block', fontWeight: '600' }}>
//                   Select Date:
//                 </label>
//                 <div style={dateGridStyle}>
//                   {next7Days.map((day) => (
//                     <button
//                       key={day.date}
//                       onClick={() => {
//                         setSelectedAppointmentDate(day.date);
//                         setSelectedAppointmentTime(''); // Reset time when date changes
//                       }}
//                       style={{
//                         ...dateGridButtonStyle,
//                         backgroundColor: day.date === selectedAppointmentDate ? '#009688' : '#FFFFFF',
//                         color: day.date === selectedAppointmentDate ? '#FFFFFF' : '#124441',
//                         border: `1px solid ${day.date === selectedAppointmentDate ? '#009688' : '#E0F2F1'}`,
//                         fontWeight: day.date === selectedAppointmentDate ? '600' : '500'
//                       }}
//                       type="button"
//                       onMouseEnter={(e) => {
//                         if (day.date !== selectedAppointmentDate) {
//                           e.currentTarget.style.backgroundColor = '#E0F2F1';
//                           e.currentTarget.style.borderColor = '#009688';
//                         }
//                       }}
//                       onMouseLeave={(e) => {
//                         if (day.date !== selectedAppointmentDate) {
//                           e.currentTarget.style.backgroundColor = '#FFFFFF';
//                           e.currentTarget.style.borderColor = '#E0F2F1';
//                         }
//                       }}
//                     >
//                       <div style={{
//                         fontSize: '0.85rem',
//                         opacity: day.date === selectedAppointmentDate ? 0.9 : 0.7
//                       }}>
//                         {day.day}
//                       </div>
//                       <div style={{
//                         fontSize: '1.1rem',
//                         fontWeight: '700',
//                         margin: '0.25rem 0'
//                       }}>
//                         {day.dateNum}
//                       </div>
//                       <div style={{
//                         fontSize: '0.85rem',
//                         opacity: day.date === selectedAppointmentDate ? 0.9 : 0.7
//                       }}>
//                         {day.month}
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Time Selection */}
//               {selectedAppointmentDate && (
//                 <div style={timeSelectionStyle}>
//                   <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block', fontWeight: '600' }}>
//                     Select Time Slot:
//                   </label>
//                   {availableTimeSlots.length === 0 ? (
//                     <div style={noSlotsStyle}>
//                       <p style={{ color: '#DC2626', margin: 0, fontSize: '0.9rem' }}>
//                         No available slots for {appointmentType} consultation on this date. Please select another date.
//                       </p>
//                     </div>
//                   ) : (
//                     <div style={timeSlotsGridStyle}>
//                       {availableTimeSlots.map((time) => (
//                         <button
//                           key={time}
//                           onClick={() => setSelectedAppointmentTime(time)}
//                           style={{
//                             ...timeSlotButtonStyle,
//                             backgroundColor: time === selectedAppointmentTime ? '#009688' : '#FFFFFF',
//                             color: time === selectedAppointmentTime ? '#FFFFFF' : '#124441',
//                             border: `1px solid ${time === selectedAppointmentTime ? '#009688' : '#E0F2F1'}`,
//                             fontWeight: time === selectedAppointmentTime ? '600' : '500'
//                           }}
//                           type="button"
//                           onMouseEnter={(e) => {
//                             if (time !== selectedAppointmentTime) {
//                               e.currentTarget.style.backgroundColor = '#E0F2F1';
//                               e.currentTarget.style.borderColor = '#009688';
//                             }
//                           }}
//                           onMouseLeave={(e) => {
//                             if (time !== selectedAppointmentTime) {
//                               e.currentTarget.style.backgroundColor = '#FFFFFF';
//                               e.currentTarget.style.borderColor = '#E0F2F1';
//                             }
//                           }}
//                         >
//                           {time}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Appointment Details Summary - Like in your screenshot */}
//               {(selectedAppointmentDate || selectedPriority) && (
//                 <div style={appointmentDetailsSummaryStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>
//                     Appointment Details
//                   </h4>
                  
//                   <div style={detailsGridStyle}>
//                     <div style={detailItemStyle}>
//                       <div style={detailLabelStyle}>Date:</div>
//                       <div style={detailValueStyle}>
//                         {selectedAppointmentDate ? getFormattedDate() : 'Not selected'}
//                       </div>
//                     </div>
                    
//                     {selectedAppointmentTime && (
//                       <div style={detailItemStyle}>
//                         <div style={detailLabelStyle}>Time:</div>
//                         <div style={detailValueStyle}>{selectedAppointmentTime}</div>
//                       </div>
//                     )}
                    
//                     <div style={detailItemStyle}>
//                       <div style={detailLabelStyle}>Type:</div>
//                       <div style={detailValueStyle}>
//                         {appointmentType === 'home' ? 'Home Consultation' : 
//                          appointmentType === 'video' ? 'Video Consultation' : 'Clinic Visit'}
//                       </div>
//                     </div>
                    
//                     {selectedPriority && (
//                       <div style={detailItemStyle}>
//                         <div style={detailLabelStyle}>Priority:</div>
//                         <div style={detailValueStyle}>
//                           {selectedPriority === 'L1' && 'High Priority'}
//                           {selectedPriority === 'L2' && 'Medium Priority'}
//                           {selectedPriority === 'L3' && 'Low Priority'}
//                         </div>
//                       </div>
//                     )}
                    
//                     <div style={detailItemStyle}>
//                       <div style={detailLabelStyle}>Doctor:</div>
//                       <div style={detailValueStyle}>{selectedDoctor.name}</div>
//                     </div>
                    
//                     <div style={detailItemStyle}>
//                       <div style={detailLabelStyle}>Specialty:</div>
//                       <div style={detailValueStyle}>{selectedDoctor.specialty}</div>
//                     </div>
                    
//                     <div style={detailItemStyle}>
//                       <div style={detailLabelStyle}>Fee:</div>
//                       <div style={{ ...detailValueStyle, color: '#009688', fontWeight: '700' }}>
//                         ₹{fee}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Confirmation Buttons Section */}
//           <div style={modalButtonsStyle}>
//             <button 
//               onClick={() => setShowTimeSlotsModal(false)} 
//               style={cancelButtonStyle} 
//               type="button"
//             >
//               Cancel
//             </button>
//             <button 
//               onClick={handleConfirmAppointment} 
//               disabled={!selectedAppointmentDate || !selectedAppointmentTime || availableTimeSlots.length === 0}
//               style={confirmAppointmentButtonStyle} 
//               type="button"
//             >
//               Book Appointment
//               <div style={{ fontSize: '0.9rem', marginTop: '0.25rem', fontWeight: 'normal', opacity: 0.9 }}>
//                 Pay ₹{fee} to confirm
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Payment Modal
//   const PaymentModal = () => {
//     if (!showPaymentModal || !selectedDoctor || !pendingAppointment) return null;

//     return (
//       <div style={modalOverlayStyle} onClick={(e) => {
//         if (e.target === e.currentTarget && paymentStatus !== 'processing') {
//           setShowPaymentModal(false);
//         }
//       }}>
//         <div style={paymentModalStyle} onClick={(e) => e.stopPropagation()}>
//           <div style={paymentModalHeaderStyle}>
//             <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
//               Complete Payment
//             </h3>
//             {paymentStatus !== 'processing' && (
//               <button 
//                 onClick={() => setShowPaymentModal(false)} 
//                 style={closeModalButtonStyle} 
//                 type="button"
//               >
//                 ×
//               </button>
//             )}
//           </div>

//           <div style={paymentContentStyle}>
//             {/* Payment Header */}
//             <div style={paymentHeaderStyle}>
//               <div style={paymentDoctorInfoStyle}>
//                 <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
//                   Dr. {selectedDoctor.name}
//                 </h4>
//                 <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
//                   {selectedDoctor.specialty}
//                 </p>
//                 <div style={appointmentDetailsStyle}>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
//                       weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
//                     })}
//                   </span>
//                   <span style={{ color: '#4F6F6B' }}> at </span>
//                   <span style={{ color: '#124441', fontWeight: '600' }}>
//                     {selectedAppointmentTime}
//                   </span>
//                 </div>
//                 <div style={{ marginTop: '0.25rem' }}>
//                   <span style={{ 
//                     backgroundColor: '#E0F2F1', 
//                     color: '#124441',
//                     padding: '0.25rem 0.5rem',
//                     borderRadius: '4px',
//                     fontSize: '0.8rem',
//                     fontWeight: '600'
//                   }}>
//                     {appointmentType === 'home' ? 'Home Consultation' : 
//                      appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment'}
//                   </span>
//                 </div>
//                 {selectedPriority && (
//                   <div style={{ marginTop: '0.5rem' }}>
//                     <PriorityBadge priority={selectedPriority} />
//                   </div>
//                 )}
//               </div>
              
//               <div style={paymentAmountStyle}>
//                 <div style={amountLabelStyle}>Total Amount</div>
//                 <div style={amountValueStyle}>₹{paymentAmount}</div>
//               </div>
//             </div>

//             {/* Payment Status */}
//             {paymentStatus === 'processing' && (
//               <div style={processingContainerStyle}>
//                 <div style={loadingSpinnerStyle}></div>
//                 <p style={{ color: '#124441', margin: '1rem 0 0 0', fontWeight: '600' }}>
//                   Processing payment...
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'success' && (
//               <div style={successContainerStyle}>
//                 <div style={successIconStyle}>✓</div>
//                 <h4 style={{ color: '#059669', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Successful!
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Your appointment has been confirmed and is being processed.
//                 </p>
//               </div>
//             )}

//             {paymentStatus === 'failed' && (
//               <div style={failedContainerStyle}>
//                 <div style={failedIconStyle}>✕</div>
//                 <h4 style={{ color: '#DC2626', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
//                   Payment Failed
//                 </h4>
//                 <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
//                   Please try again or use a different payment method.
//                 </p>
//               </div>
//             )}

//             {/* Payment Options */}
//             {paymentStatus === 'pending' && (
//               <>
//                 <div style={paymentOptionsStyle}>
//                   <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem' }}>
//                     Choose Payment Method
//                   </h4>
                  
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     disabled={paymentLoading}
//                     style={razorpayButtonStyle}
//                     type="button"
//                   >
//                     <div style={paymentMethodIconStyle}>💳</div>
//                     <div>
//                       <div style={paymentMethodNameStyle}>Credit/Debit Card</div>
//                       <div style={paymentMethodDescStyle}>Pay with Razorpay</div>
//                     </div>
//                   </button>
//                 </div>

//                 <div style={securityInfoStyle}>
//                   <div style={secureBadgeStyle}>🔒</div>
//                   <span style={{ fontSize: '0.85rem', color: '#4F6F6B' }}>
//                     Secure payment powered by Razorpay
//                   </span>
//                 </div>
//               </>
//             )}

//             {/* Action Buttons */}
//             <div style={paymentButtonsStyle}>
//               {paymentStatus === 'pending' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => processPayment(pendingAppointment)}
//                     style={paymentConfirmButtonStyle(paymentLoading)}
//                     type="button"
//                     disabled={paymentLoading}
//                   >
//                     {paymentLoading ? 'Processing...' : `Pay ₹${paymentAmount}`}
//                   </button>
//                 </>
//               )}

//               {paymentStatus === 'success' && (
//                 <button 
//                   onClick={() => setShowPaymentModal(false)}
//                   style={paymentDoneButtonStyle}
//                   type="button"
//                 >
//                   Done
//                 </button>
//               )}

//               {paymentStatus === 'failed' && (
//                 <>
//                   <button 
//                     onClick={() => {
//                       setShowPaymentModal(false);
//                       setShowTimeSlotsModal(true);
//                     }}
//                     style={paymentCancelButtonStyle}
//                     type="button"
//                   >
//                     Back
//                   </button>
//                   <button 
//                     onClick={() => {
//                       setPaymentStatus('pending');
//                       processPayment(pendingAppointment);
//                     }}
//                     style={paymentRetryButtonStyle}
//                     type="button"
//                   >
//                     Try Again
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Main render
//   return (
//     <div style={containerStyle}>
//       {/* Header Section */}
//       <div style={headerStyle}>
//         <div>
//           <h2 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>Book Consultation</h2>
//           <p style={{ color: '#4F6F6B', margin: 0 }}>
//             Find and book appointments with specialized doctors
//           </p>
//         </div>
//         <div style={headerButtonsStyle}>
//           <button 
//             onClick={() => setActiveView('appointments')}
//             style={backButtonStyle}
//             type="button"
//           >
//             ← Back to Appointments
//           </button>
//         </div>
//       </div>

//       {/* Search and Filter Section */}
//       <div style={searchSectionStyle}>
//         <div style={searchBoxContainerStyle}>
//           <input
//             type="text"
//             placeholder="Search for doctors or medical conditions..."
//             value={doctorSearchQuery}
//             onChange={(e) => setDoctorSearchQuery(e.target.value)}
//             style={searchInputStyle}
//           />
//         </div>
        
//         <div style={filterButtonsStyle}>
//           <button
//             onClick={() => {
//               setShowPediatricDoctors(!showPediatricDoctors);
//               setShowPregnancyDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPediatricDoctors)}
//             type="button"
//           >
//             👶 Pediatric
//           </button>
//           <button
//             onClick={() => {
//               setShowPregnancyDoctors(!showPregnancyDoctors);
//               setShowPediatricDoctors(false);
//               setShowGeneralDoctors(false);
//             }}
//             style={filterButtonStyle(showPregnancyDoctors)}
//             type="button"
//           >
//             🤰 Pregnancy
//           </button>
//           <button
//             onClick={() => {
//               setShowGeneralDoctors(!showGeneralDoctors);
//               setShowPediatricDoctors(false);
//               setShowPregnancyDoctors(false);
//             }}
//             style={filterButtonStyle(showGeneralDoctors)}
//             type="button"
//           >
//             🏥 General
//           </button>
//         </div>
//       </div>

//       {/* Loading and Error States */}
//       {loading && (
//         <div style={loadingContainerStyle}>
//           <div style={loadingSpinnerStyle}></div>
//           <p style={{ color: '#124441', marginTop: '1rem' }}>Loading doctors...</p>
//         </div>
//       )}

//       {error && (
//         <div style={errorContainerStyle}>
//           <p style={{ color: '#DC2626' }}>{error}</p>
//           <button 
//             onClick={() => window.location.reload()} 
//             style={retryButtonStyle}
//             type="button"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Doctors List */}
//       {!loading && !error && (
//         <div style={doctorsListStyle}>
//           {!showPediatricDoctors && !showPregnancyDoctors && !showGeneralDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>All Specialists</h3>
//               <p style={{ color: '#4F6F6B', marginBottom: '1rem' }}>
//                 Please select a category above to view doctors
//               </p>
//             </div>
//           )}

//           {showPediatricDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>👶 Pediatric Specialists ({filteredPediatricDoctors.length})</h3>
//               {filteredPediatricDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No pediatric doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredPediatricDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}

//           {showPregnancyDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🤰 Pregnancy Specialists ({filteredPregnancyDoctors.length})</h3>
//               {filteredPregnancyDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No pregnancy doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredPregnancyDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}

//           {showGeneralDoctors && (
//             <div style={categorySectionStyle}>
//               <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🏥 General Doctors ({filteredGeneralDoctors.length})</h3>
//               {filteredGeneralDoctors.length === 0 ? (
//                 <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
//                   No general doctors found matching your search.
//                 </p>
//               ) : (
//                 filteredGeneralDoctors.map((doctor) => (
//                   <DoctorCard 
//                     key={doctor.id}
//                     doctor={doctor}
//                     getAppointmentDetails={getAppointmentDetails}
//                     handleBookAppointmentClick={handleBookAppointmentClick}
//                     handleBookHomeConsultationClick={handleBookHomeConsultationClick}
//                     handleBookVideoConsultationClick={handleBookVideoConsultationClick}
//                     handleStartVideoCallClick={handleStartVideoCallClick}
//                   />
//                 ))
//               )}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Modals */}
//       <TimeSlotsModal />
//       <PaymentModal />

//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
        
//         @keyframes spin {
//           0% { transform: rotate(0deg); }
//           100% { transform: rotate(360deg); }
//         }
//       `}</style>
//     </div>
//   );
// };

// // New Styles for Appointment Booking Modal
// const priorityButtonStyle = {
//   flex: 1,
//   padding: '0.75rem',
//   borderRadius: '10px',
//   border: '2px solid #E5E7EB',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   transition: 'all 0.2s ease'
// };

// const dateGridStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(7, 1fr)',
//   gap: '0.5rem'
// };

// const dateGridButtonStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   padding: '0.75rem',
//   borderRadius: '10px',
//   border: '1px solid #E0F2F1',
//   cursor: 'pointer',
//   transition: 'all 0.2s ease',
//   minWidth: '60px'
// };

// const timeSlotButtonStyle = {
//   padding: '0.75rem',
//   borderRadius: '8px',
//   border: '1px solid #E0F2F1',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   textAlign: 'center',
//   transition: 'all 0.2s ease'
// };

// const appointmentDetailsSummaryStyle = {
//   backgroundColor: '#F8FAFC',
//   padding: '1.25rem',
//   borderRadius: '12px',
//   marginTop: '1.5rem',
//   border: '1px solid #E2E8F0'
// };

// const detailsGridStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(2, 1fr)',
//   gap: '1rem'
// };

// const detailItemStyle = {
//   display: 'flex',
//   flexDirection: 'column'
// };

// const detailLabelStyle = {
//   color: '#64748B',
//   fontSize: '0.85rem',
//   marginBottom: '0.25rem'
// };

// const detailValueStyle = {
//   color: '#124441',
//   fontWeight: '600',
//   fontSize: '0.95rem'
// };

// // New Styles for Loading and Error States
// const loadingContainerStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
//   padding: '4rem',
//   backgroundColor: '#FFFFFF',
//   borderRadius: '12px',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1',
//   marginTop: '2rem'
// };

// const errorContainerStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
//   padding: '3rem',
//   backgroundColor: '#FEE2E2',
//   borderRadius: '12px',
//   border: '1px solid #FECACA',
//   marginTop: '2rem',
//   textAlign: 'center'
// };

// const retryButtonStyle = {
//   backgroundColor: '#DC2626',
//   color: 'white',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   marginTop: '1rem',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#B91C1C',
//     transform: 'translateY(-2px)'
//   }
// };

// // Existing Styles (keep all your existing styles below)
// const containerStyle = {
//   maxWidth: '1200px',
//   margin: '0 auto',
//   padding: '1.5rem',
//   backgroundColor: '#FFFFFF',
//   minHeight: '100vh'
// };

// const headerStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '2rem',
//   marginTop: '125px',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const headerButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const backButtonStyle = {
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const searchSectionStyle = {
//   marginBottom: '2rem'
// };

// const searchBoxContainerStyle = {
//   position: 'relative',
//   marginBottom: '1rem'
// };

// const searchInputStyle = {
//   width: '100%',
//   padding: '1rem 1.5rem',
//   fontSize: '1rem',
//   border: '2px solid #E0F2F1',
//   borderRadius: '12px',
//   outline: 'none',
//   transition: 'border-color 0.3s ease',
//   ':focus': {
//     borderColor: '#009688'
//   }
// };

// const filterButtonsStyle = {
//   display: 'flex',
//   gap: '1rem',
//   flexWrap: 'wrap'
// };

// const filterButtonStyle = (isActive) => ({
//   backgroundColor: isActive ? '#009688' : '#E0F2F1',
//   color: isActive ? 'white' : '#4F6F6B',
//   padding: '0.75rem 1.5rem',
//   borderRadius: '10px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: isActive ? '#00796B' : '#B2DFDB',
//     transform: 'translateY(-2px)'
//   }
// });

// const doctorsListStyle = {
//   display: 'flex',
//   flexDirection: 'column',
//   gap: '1.5rem'
// };

// const categorySectionStyle = {
//   backgroundColor: '#FFFFFF',
//   padding: '1.5rem',
//   borderRadius: '12px',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1'
// };

// // Doctor Card Styles
// const doctorCardStyle = {
//   backgroundColor: '#FFFFFF',
//   borderRadius: '12px',
//   padding: '1.5rem',
//   marginBottom: '1rem',
//   boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
//   border: '1px solid #E0F2F1',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     boxShadow: '0 4px 12px rgba(18, 68, 65, 0.12)',
//     transform: 'translateY(-2px)'
//   }
// };

// const doctorCardHeaderStyle = {
//   display: 'flex',
//   alignItems: 'flex-start',
//   gap: '1rem',
//   marginBottom: '1rem'
// };

// const doctorAvatarStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '1.5rem',
//   fontWeight: '600'
// };

// const doctorBasicInfoStyle = {
//   flex: 1
// };

// const doctorDetailsStyle = {
//   marginBottom: '1rem'
// };

// const doctorMetaStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//   gap: '0.75rem',
//   marginTop: '1rem'
// };

// const metaItemStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.5rem'
// };

// const metaLabelStyle = {
//   color: '#009688',
//   fontSize: '1rem'
// };

// const metaValueStyle = {
//   color: '#4F6F6B',
//   fontSize: '0.9rem'
// };

// const doctorActionsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   flexWrap: 'wrap'
// };

// const bookButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const homeConsultButtonStyle = {
//   flex: 1,
//   backgroundColor: '#4DB6AC',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#26A69A',
//     transform: 'translateY(-2px)'
//   }
// };

// const videoButtonStyle = {
//   flex: 1,
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C',
//     transform: 'translateY(-2px)'
//   }
// };

// const bookedButtonStyle = {
//   flex: 1,
//   backgroundColor: '#E0F2F1',
//   color: '#4F6F6B',
//   padding: '0.75rem 1rem',
//   borderRadius: '8px',
//   border: 'none',
//   cursor: 'not-allowed',
//   fontSize: '0.9rem',
//   fontWeight: '600'
// };

// const appointmentStatusContainerStyle = {
//   marginTop: '1rem'
// };

// const appointmentBadgeStyle = {
//   backgroundColor: '#E0F2F1',
//   padding: '0.75rem',
//   borderRadius: '8px',
//   marginBottom: '0.5rem',
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center'
// };

// const startVideoButtonStyle = {
//   backgroundColor: '#00796B',
//   color: 'white',
//   padding: '0.5rem 1rem',
//   borderRadius: '6px',
//   border: 'none',
//   cursor: 'pointer',
//   fontSize: '0.85rem',
//   fontWeight: '600',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00695C'
//   }
// };

// // Modal Styles
// const modalOverlayStyle = {
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: 'rgba(18, 68, 65, 0.7)',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
//   zIndex: 10000,
//   padding: '1rem',
//   animation: 'fadeIn 0.3s ease'
// };

// const timeSlotsModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '600px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const modalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const closeModalButtonStyle = {
//   backgroundColor: 'transparent',
//   border: 'none',
//   fontSize: '2rem',
//   color: '#4F6F6B',
//   cursor: 'pointer',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   borderRadius: '50%',
//   ':hover': {
//     backgroundColor: '#B2DFDB',
//     color: '#124441'
//   }
// };

// const modalContentStyle = {
//   padding: '1.5rem'
// };

// const doctorModalInfoStyle = {
//   marginBottom: '1.5rem'
// };

// const doctorModalHeaderStyle = {
//   marginBottom: '1.5rem',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const consultationFeeStyle = {
//   backgroundColor: '#E0F2F1',
//   color: '#124441',
//   padding: '0.5rem 1rem',
//   borderRadius: '8px',
//   fontSize: '0.9rem',
//   fontWeight: '600',
//   display: 'inline-block'
// };

// const prioritySelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const priorityButtonsStyle = {
//   display: 'flex',
//   gap: '0.75rem',
//   marginBottom: '0.5rem'
// };

// const dateSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const timeSelectionStyle = {
//   marginBottom: '1.5rem'
// };

// const timeSlotsGridStyle = {
//   display: 'grid',
//   gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
//   gap: '0.5rem'
// };

// const noSlotsStyle = {
//   backgroundColor: '#FEE2E2',
//   padding: '1rem',
//   borderRadius: '8px',
//   textAlign: 'center',
//   border: '1px solid #FECACA'
// };

// const modalButtonsStyle = {
//   padding: '1.5rem',
//   display: 'flex',
//   gap: '1rem',
//   borderTop: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderBottomLeftRadius: '20px',
//   borderBottomRightRadius: '20px'
// };

// const cancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const confirmAppointmentButtonStyle = {
//   flex: 2,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   display: 'flex',
//   flexDirection: 'column',
//   justifyContent: 'center',
//   alignItems: 'center',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   },
//   ':disabled': {
//     backgroundColor: '#B2DFDB',
//     cursor: 'not-allowed',
//     transform: 'none'
//   }
// };

// // Payment Modal Styles
// const paymentModalStyle = {
//   backgroundColor: 'white',
//   borderRadius: '20px',
//   width: '100%',
//   maxWidth: '500px',
//   maxHeight: '90vh',
//   overflowY: 'auto',
//   animation: 'fadeIn 0.3s ease'
// };

// const paymentModalHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   padding: '1.5rem',
//   borderBottom: '1px solid #E0F2F1',
//   backgroundColor: '#E0F2F1',
//   borderTopLeftRadius: '20px',
//   borderTopRightRadius: '20px'
// };

// const paymentContentStyle = {
//   padding: '1.5rem'
// };

// const paymentHeaderStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'flex-start',
//   marginBottom: '2rem',
//   paddingBottom: '1rem',
//   borderBottom: '1px solid #E0F2F1'
// };

// const paymentDoctorInfoStyle = {
//   flex: 1
// };

// const appointmentDetailsStyle = {
//   marginTop: '0.5rem',
//   fontSize: '0.9rem',
//   color: '#4F6F6B'
// };

// const paymentAmountStyle = {
//   textAlign: 'right'
// };

// const amountLabelStyle = {
//   fontSize: '0.9rem',
//   color: '#4F6F6B',
//   marginBottom: '0.25rem'
// };

// const amountValueStyle = {
//   fontSize: '1.8rem',
//   fontWeight: '700',
//   color: '#009688'
// };

// const processingContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem 0'
// };

// const loadingSpinnerStyle = {
//   width: '50px',
//   height: '50px',
//   border: '4px solid #f3f3f3',
//   borderTop: '4px solid #009688',
//   borderRadius: '50%',
//   animation: 'spin 1s linear infinite',
//   margin: '0 auto'
// };

// const successContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const successIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#009688',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const failedContainerStyle = {
//   textAlign: 'center',
//   padding: '2rem',
//   backgroundColor: '#FEE2E2',
//   borderRadius: '12px',
//   margin: '1rem 0'
// };

// const failedIconStyle = {
//   width: '60px',
//   height: '60px',
//   backgroundColor: '#DC2626',
//   color: 'white',
//   borderRadius: '50%',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   fontSize: '2rem',
//   margin: '0 auto'
// };

// const paymentOptionsStyle = {
//   marginBottom: '1.5rem'
// };

// const razorpayButtonStyle = {
//   backgroundColor: '#E0F2F1',
//   border: '2px solid #B2DFDB',
//   borderRadius: '12px',
//   padding: '1rem',
//   display: 'flex',
//   alignItems: 'center',
//   gap: '0.75rem',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   textAlign: 'left',
//   width: '100%',
//   ':hover': {
//     borderColor: '#009688',
//     backgroundColor: '#B2DFDB'
//   }
// };

// const paymentMethodIconStyle = {
//   fontSize: '1.5rem',
//   width: '40px',
//   height: '40px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center'
// };

// const paymentMethodNameStyle = {
//   fontSize: '0.95rem',
//   fontWeight: '600',
//   color: '#124441'
// };

// const paymentMethodDescStyle = {
//   fontSize: '0.8rem',
//   color: '#4F6F6B',
//   marginTop: '0.25rem'
// };

// const securityInfoStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   gap: '0.5rem',
//   padding: '1rem',
//   backgroundColor: '#E0F2F1',
//   borderRadius: '8px',
//   marginBottom: '1rem'
// };

// const secureBadgeStyle = {
//   fontSize: '1rem'
// };

// const paymentButtonsStyle = {
//   display: 'flex',
//   gap: '1rem'
// };

// const paymentCancelButtonStyle = {
//   flex: 1,
//   backgroundColor: '#B2DFDB',
//   color: '#4F6F6B',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#80CBC4',
//     color: '#124441'
//   }
// };

// const paymentConfirmButtonStyle = (isDisabled) => ({
//   flex: 1,
//   backgroundColor: isDisabled ? '#B2DFDB' : '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: isDisabled ? 'not-allowed' : 'pointer',
//   transition: 'all 0.3s ease',
//   opacity: isDisabled ? 0.7 : 1,
//   ':hover': !isDisabled ? {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   } : {}
// });

// const paymentDoneButtonStyle = {
//   flex: 1,
//   backgroundColor: '#009688',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#00796B',
//     transform: 'translateY(-2px)'
//   }
// };

// const paymentRetryButtonStyle = {
//   flex: 1,
//   backgroundColor: '#DC2626',
//   color: 'white',
//   padding: '0.875rem',
//   borderRadius: '12px',
//   border: 'none',
//   fontSize: '1rem',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: 'all 0.3s ease',
//   ':hover': {
//     backgroundColor: '#B91C1C',
//     transform: 'translateY(-2px)'
//   }
// };

// export default ConsultationView;



















// appointment integration done

import React, { useState, useEffect } from 'react';

// Priority Badge Component
const PriorityBadge = ({ priority }) => {
  const priorityConfig = {
    'L1': { label: 'High Priority', color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
    'L2': { label: 'Medium Priority', color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
    'L3': { label: 'Low Priority', color: '#059669', bg: '#D1FAE5', icon: '✅' }
  };

  const config = priorityConfig[priority] || priorityConfig['L2'];

  return (
    <div style={{
      backgroundColor: config.bg,
      color: config.color,
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: '600',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      border: `1px solid ${config.color}20`,
      marginTop: '0.25rem'
    }}>
      <span>{config.icon}</span>
      {config.label}
    </div>
  );
};

// Doctor Card Component
const DoctorCard = ({ 
  doctor, 
  getAppointmentDetails, 
  handleBookAppointmentClick, 
  handleBookHomeConsultationClick,
  handleBookVideoConsultationClick,
  handleStartVideoCallClick
}) => {
  const clinicAppointment = getAppointmentDetails(doctor.id, 'clinic');
  const homeAppointment = getAppointmentDetails(doctor.id, 'home');
  const videoAppointment = getAppointmentDetails(doctor.id, 'video');
  
  const priorityConfig = {
    'L1': { color: '#DC2626', bg: '#FEE2E2', icon: '⚠️' },
    'L2': { color: '#D97706', bg: '#FEF3C7', icon: '⏰' },
    'L3': { color: '#059669', bg: '#D1FAE5', icon: '✅' }
  };

  const config = priorityConfig[doctor.priority] || priorityConfig['L2'];

  // Extract first letter for avatar
  const getInitials = (name) => {
    if (!name) return 'D';
    const names = name.split(' ');
    if (names.length > 1) {
      return (names[0].charAt(0) + names[1].charAt(0)).toUpperCase();
    }
    return names[0].charAt(0).toUpperCase();
  };

  return (
    <div style={doctorCardStyle}>
      <div style={doctorCardHeaderStyle}>
        <div style={doctorAvatarStyle}>
          {getInitials(doctor.name)}
        </div>
        <div style={doctorBasicInfoStyle}>
          <h4 style={{ color: '#124441', margin: '0 0 0.25rem 0' }}>
            {doctor.name || 'Dr. Unknown'}
          </h4>
          <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
            {doctor.specialty} • {doctor.experience}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
            <span style={{ color: '#f59e0b', fontWeight: '600' }}>★ {doctor.rating || 4.5}</span>
            <span style={{ color: '#4F6F6B', fontSize: '0.85rem' }}>({doctor.patients || '100+'})</span>
            <div style={{
              backgroundColor: config.bg,
              color: config.color,
              padding: '0.1rem 0.5rem',
              borderRadius: '10px',
              fontSize: '0.75rem',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem',
              marginLeft: '0.5rem'
            }}>
              {config.icon} {doctor.priority}
            </div>
          </div>
        </div>
      </div>

      <div style={doctorDetailsStyle}>
        <p style={{ color: '#4F6F6B', margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
          {doctor.description}
        </p>
        <div style={doctorMetaStyle}>
          <div style={metaItemStyle}>
            <span style={metaLabelStyle}>🏥</span>
            <span style={metaValueStyle}>{doctor.hospital}</span>
          </div>
          <div style={metaItemStyle}>
            <span style={metaLabelStyle}>🗣️</span>
            <span style={metaValueStyle}>{doctor.languages}</span>
          </div>
          <div style={metaItemStyle}>
            <span style={metaLabelStyle}>💰</span>
            <span style={metaValueStyle}>Clinic: ₹{doctor.consultationFee}</span>
          </div>
          {doctor.videoConsultFee && (
            <div style={metaItemStyle}>
              <span style={metaLabelStyle}>🎥</span>
              <span style={metaValueStyle}>Video: ₹{doctor.videoConsultFee}</span>
            </div>
          )}
          {doctor.homeConsultation && (
            <div style={metaItemStyle}>
              <span style={metaLabelStyle}>🏠</span>
              <span style={metaValueStyle}>Home: ₹{doctor.homeConsultFee}</span>
            </div>
          )}
        </div>
      </div>

      <div style={doctorActionsStyle}>
        {/* Clinic Appointment Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleBookAppointmentClick(doctor, 'clinic');
          }}
          style={clinicAppointment ? bookedButtonStyle : bookButtonStyle}
          type="button"
        >
          {clinicAppointment ? '✓ Clinic Booked' : `Book Clinic (₹${doctor.consultationFee})`}
        </button>
        
        {/* Home Consultation Button */}
        {doctor.homeConsultation && (
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleBookHomeConsultationClick(doctor);
            }}
            style={homeAppointment ? bookedButtonStyle : homeConsultButtonStyle}
            type="button"
          >
            {homeAppointment ? '✓ Home Visit Booked' : `Book Home (₹${doctor.homeConsultFee})`}
          </button>
        )}
        
        {/* Video Consultation Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleBookVideoConsultationClick(doctor);
          }}
          style={videoAppointment ? bookedButtonStyle : videoButtonStyle}
          type="button"
        >
          {videoAppointment ? '✓ Video Booked' : `Book Video (₹${doctor.videoConsultFee || doctor.consultationFee})`}
        </button>
      </div>

      {(clinicAppointment || homeAppointment || videoAppointment) && (
        <div style={appointmentStatusContainerStyle}>
          {clinicAppointment && (
            <div style={appointmentBadgeStyle}>
              <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
                ✓ Clinic: {clinicAppointment.date} at {clinicAppointment.time}
              </span>
            </div>
          )}
          
          {homeAppointment && (
            <div style={appointmentBadgeStyle}>
              <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
                ✓ Home: {homeAppointment.date} at {homeAppointment.time}
              </span>
            </div>
          )}
          
          {videoAppointment && (
            <div style={appointmentBadgeStyle}>
              <span style={{ color: '#059669', fontWeight: '600', fontSize: '0.9rem' }}>
                ✓ Video: {videoAppointment.date} at {videoAppointment.time}
              </span>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleStartVideoCallClick(doctor);
                }}
                style={startVideoButtonStyle}
                type="button"
              >
                Start Video Call
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ConsultationView = ({
  doctorSearchQuery,
  setDoctorSearchQuery,
  setActiveView,
  handleBookAppointment,
  userAppointments,
  profile,
  addNotification
}) => {
  // State
  const [showTimeSlotsModal, setShowTimeSlotsModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedAppointmentTime, setSelectedAppointmentTime] = useState('');
  const [selectedAppointmentDate, setSelectedAppointmentDate] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [appointmentType, setAppointmentType] = useState('clinic');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const [paymentId, setPaymentId] = useState('');
  const [pendingAppointment, setPendingAppointment] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [showPediatricDoctors, setShowPediatricDoctors] = useState(false);
  const [showPregnancyDoctors, setShowPregnancyDoctors] = useState(false);
  const [showGeneralDoctors, setShowGeneralDoctors] = useState(false);
  const [bookedAppointments, setBookedAppointments] = useState([]);
  const [doctorsData, setDoctorsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // API Endpoints
  const PROFILE_API = "http://127.0.0.1:8000/api/doctor/api/profiles/";
  const APPOINTMENT_API_URL = "http://127.0.0.1:8000/user/api/appointment/";

  // Effects
  useEffect(() => {
    if (userAppointments) setBookedAppointments(userAppointments);
  }, [userAppointments]);

  // Fetch doctors from API
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Fetching doctors from:', PROFILE_API);
        const response = await fetch(PROFILE_API);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('API Response:', data);
        
        // Transform API data to match our structure
        const transformedDoctors = data.map((doctor, index) => {
          console.log('Processing doctor:', doctor);
          
          // Extract doctor name properly - check multiple possible fields
          const doctorName = doctor.name || 
                            doctor.full_name || 
                            doctor.doctor_name || 
                            `Dr. Doctor ${index + 1}`;
          
          // Extract specialty properly
          const specialty = doctor.specialty || 
                           doctor.specialization || 
                           doctor.category || 
                           'General';
          
          // Extract hospital/clinic
          const hospital = doctor.hospital || 
                          doctor.clinic || 
                          doctor.organization || 
                          'Healthcare Center';
          
          // Extract languages
          const languages = doctor.languages || 
                           doctor.spoken_languages || 
                           'English, Hindi';
          
          // Extract description
          const description = doctor.description || 
                            doctor.bio || 
                            doctor.about || 
                            `${specialty} specialist with extensive experience`;
          
          // Extract experience
          const experience = doctor.experience || 
                           doctor.years_of_experience || 
                           `${Math.floor(Math.random() * 20) + 5} years`;
          
          // Extract consultation fees
          const consultationFee = doctor.consultation_fee || 
                                doctor.fee || 
                                doctor.clinic_fee || 
                                '800';
          
          const videoConsultFee = doctor.video_consult_fee || 
                                 doctor.video_fee || 
                                 '500';
          
          const homeConsultFee = doctor.home_consult_fee || 
                                doctor.home_visit_fee || 
                                '1200';
          
          // Determine doctor category based on specialty
          const specialtyLower = specialty.toLowerCase();
          const isPediatric = specialtyLower.includes('pediatric') || 
                             specialtyLower.includes('child') ||
                             doctor.category?.toLowerCase() === 'pediatric';
          
          const isPregnancy = specialtyLower.includes('obstetric') || 
                             specialtyLower.includes('gynecology') || 
                             specialtyLower.includes('pregnancy') ||
                             specialtyLower.includes('maternity') ||
                             doctor.category?.toLowerCase() === 'pregnancy';
          
          const isGeneral = !isPediatric && !isPregnancy;
          
          // Generate ID
          const categoryPrefix = isPediatric ? 'ped_' : isPregnancy ? 'preg_' : 'gen_';
          
          // Generate time slots
          const generateTimeSlots = () => {
            const slots = [];
            const startHour = 9;
            const endHour = 17;
            
            for (let i = startHour; i <= endHour; i += 2) {
              const hour = i % 12 || 12;
              const period = i < 12 ? 'AM' : 'PM';
              slots.push(`${hour}:00 ${period}`);
            }
            return slots;
          };

          return {
            id: doctor.id || `${categoryPrefix}${index + 1}`,
            name: doctorName.startsWith('Dr. ') ? doctorName : `Dr. ${doctorName}`,
            specialty: specialty,
            experience: experience,
            languages: languages,
            consultationFee: consultationFee,
            videoConsultFee: videoConsultFee,
            homeConsultFee: homeConsultFee,
            availableSlots: doctor.available_slots || doctor.time_slots || generateTimeSlots(),
            rating: doctor.rating || parseFloat((Math.random() * 1 + 4).toFixed(1)),
            patients: doctor.patients_count || 
                     doctor.total_patients || 
                     `${Math.floor(Math.random() * 10) + 1}k+`,
            description: description,
            hospital: hospital,
            isPediatric: isPediatric,
            isPregnancy: isPregnancy,
            isGeneral: isGeneral,
            homeConsultation: doctor.home_consultation !== false,
            videoConsultation: doctor.video_consultation !== false,
            priority: doctor.priority || (isPediatric || isPregnancy ? 'L1' : 'L2'),
            keywords: doctor.keywords || doctor.tags || [specialty.toLowerCase()],
            email: doctor.email,
            phone: doctor.phone,
            address: doctor.address,
            qualifications: doctor.qualifications,
            image: doctor.image || doctor.profile_picture
          };
        });
        
        console.log('Transformed doctors:', transformedDoctors);
        setDoctorsData(transformedDoctors);
      } catch (err) {
        console.error('Error fetching doctors:', err);
        setError(`Failed to load doctors: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Initialize Razorpay
  useEffect(() => {
    const initializeRazorpay = async () => {
      const isLoaded = await loadRazorpayScript();
      setRazorpayLoaded(isLoaded);
      if (!isLoaded && addNotification) {
        addNotification('Payment Error', 'Payment service is not available. Please try again.', 'error');
      }
    };
    initializeRazorpay();
  }, [addNotification]);

  // Load Razorpay Script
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

  // Filter doctors by category
  const pediatricDoctors = doctorsData.filter(doctor => doctor.isPediatric);
  const pregnancyDoctors = doctorsData.filter(doctor => doctor.isPregnancy);
  const generalDoctors = doctorsData.filter(doctor => doctor.isGeneral);

  // Filter doctors by search query
  const filteredPediatricDoctors = pediatricDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    (doctor.keywords && doctor.keywords.some(keyword => 
      keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
    ))
  );

  const filteredPregnancyDoctors = pregnancyDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    (doctor.keywords && doctor.keywords.some(keyword => 
      keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
    ))
  );

  const filteredGeneralDoctors = generalDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(doctorSearchQuery.toLowerCase()) ||
    (doctor.keywords && doctor.keywords.some(keyword => 
      keyword.toLowerCase().includes(doctorSearchQuery.toLowerCase())
    ))
  );

  // Helper Functions
  const getAppointmentDetails = (doctorId, type) => {
    return bookedAppointments.find(appt => 
      appt.doctorId === doctorId && 
      appt.status === 'confirmed' && 
      appt.type === type &&
      new Date(appt.appointmentDateTime) > new Date()
    );
  };

  const convertTo24Hour = (time12h) => {
    if (!time12h) return '';
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    
    if (hours === '12') {
      hours = '00';
    }
    
    if (modifier === 'PM') {
      hours = parseInt(hours, 10) + 12;
    }
    
    return `${hours.toString().padStart(2, '0')}:${minutes}`;
  };

  const isTimeSlotAvailable = (doctorId, date, time, type) => {
    const appointmentDateTime = new Date(date + 'T' + convertTo24Hour(time));
    
    const existingAppointment = bookedAppointments.find(appt => 
      appt.doctorId === doctorId && 
      appt.type === type &&
      new Date(appt.appointmentDateTime).getTime() === appointmentDateTime.getTime() &&
      appt.status === 'confirmed'
    );
    
    return !existingAppointment;
  };

  const handleBookAppointmentClick = (doctor, type = 'clinic') => {
    setSelectedDoctor(doctor);
    setAppointmentType(type);
    setSelectedPriority('');
    setSelectedAppointmentDate('');
    setSelectedAppointmentTime('');
    setShowTimeSlotsModal(true);
  };

  const handleBookHomeConsultationClick = (doctor) => {
    if (!doctor.homeConsultation) {
      alert(`Dr. ${doctor.name} does not offer home consultation services. Please book a clinic appointment.`);
      handleBookAppointmentClick(doctor, 'clinic');
      return;
    }
    handleBookAppointmentClick(doctor, 'home');
  };

  const handleBookVideoConsultationClick = (doctor) => {
    handleBookAppointmentClick(doctor, 'video');
  };

  const handleStartVideoCallClick = (doctor) => {
    alert(`Starting video call with Dr. ${doctor.name}...`);
    // In a real app, this would connect to a video call service
  };

  // Handle form submission to save appointment to database
  const handleSubmit = async (appointmentData) => {
    try {
      console.log('Saving appointment to database:', appointmentData);
      
      // Map priority values to match Django model choices
      const priorityMap = {
        'L1': 'high',
        'L2': 'medium',
        'L3': 'low'
      };
      
      // Prepare data for Django API
      const formData = {
        doctor: appointmentData.doctorName,
        date: appointmentData.date,
        time: convertTo24Hour(appointmentData.time), // Convert to 24-hour format
        priority: priorityMap[appointmentData.priority] || 'medium',
        fee: appointmentData.fee.toString(),
        type: appointmentData.type
      };

      console.log('Form data for API:', formData);

      const response = await fetch(APPOINTMENT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('Appointment saved successfully:', result);
      
      // Return the saved appointment with database ID
      return {
        ...appointmentData,
        dbId: result.id, // ID from Django database
        savedToDatabase: true
      };
      
    } catch (error) {
      console.error('Error saving appointment to database:', error);
      throw error;
    }
  };

  const handleConfirmAppointment = () => {
    if (!selectedDoctor || !selectedAppointmentDate || !selectedAppointmentTime) {
      alert('Please select date and time');
      return;
    }

    // Check if time slot is available
    if (!isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, selectedAppointmentTime, appointmentType)) {
      alert('This time slot is already booked. Please choose another time.');
      return;
    }

    const fee = appointmentType === 'home' 
      ? parseInt(selectedDoctor.homeConsultFee || selectedDoctor.consultationFee)
      : appointmentType === 'video'
      ? parseInt(selectedDoctor.videoConsultFee || selectedDoctor.consultationFee)
      : parseInt(selectedDoctor.consultationFee);

    const newAppointment = {
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialty: selectedDoctor.specialty,
      date: selectedAppointmentDate,
      time: selectedAppointmentTime,
      status: 'pending',
      priority: selectedPriority || selectedDoctor.priority || 'L2',
      type: appointmentType,
      fee: fee,
      id: `appt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      category: selectedDoctor.isPediatric ? 'Pediatric' : 
                selectedDoctor.isPregnancy ? 'Pregnancy' : 
                selectedDoctor.isGeneral ? 'General' : 'General',
      hospital: selectedDoctor.hospital,
      doctorExperience: selectedDoctor.experience,
      appointmentDateTime: new Date(selectedAppointmentDate + 'T' + convertTo24Hour(selectedAppointmentTime)).toISOString(),
      paymentRequired: true,
      createdAt: new Date().toISOString()
    };

    setPaymentAmount(fee);
    setPendingAppointment(newAppointment);
    setShowTimeSlotsModal(false);
    setShowPaymentModal(true);
  };

  const processPayment = async (appointmentDetails) => {
    if (!razorpayLoaded) {
      alert('Payment system is loading, please try again in a moment.');
      return false;
    }

    setPaymentLoading(true);
    setPaymentStatus('processing');

    try {
      const options = {
        key: 'rzp_test_1DP5mmOlF5G5ag',
        amount: paymentAmount * 100,
        currency: 'INR',
        name: 'QuickMed Healthcare',
        description: `${appointmentType === 'video' ? 'Video' : appointmentType === 'home' ? 'Home' : 'Clinic'} Consultation with Dr. ${selectedDoctor.name}`,
        handler: (response) => handlePaymentSuccess(response, appointmentDetails),
        prefill: {
          name: profile?.fullName || 'Patient',
          email: profile?.email || 'patient@example.com',
          contact: profile?.phone || '9999999999'
        },
        theme: { color: '#009688' },
        modal: {
          ondismiss: () => {
            setPaymentLoading(false);
            setPaymentStatus('failed');
            setTimeout(() => {
              alert('Payment was cancelled. Please try again.');
            }, 500);
          }
        }
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
      return true;
    } catch (error) {
      console.error('Error initiating payment:', error);
      setPaymentLoading(false);
      setPaymentStatus('failed');
      alert('Payment failed to initialize. Please try again.');
      return false;
    }
  };

  const handlePaymentSuccess = async (paymentResponse, appointmentDetails) => {
    try {
      setPaymentId(paymentResponse.razorpay_payment_id);
      setPaymentStatus('success');
      
      await verifyPayment(paymentResponse);
      
      setTimeout(() => {
        completeAppointmentBooking(appointmentDetails);
      }, 1500);
    } catch (error) {
      console.error('Payment verification failed:', error);
      setPaymentStatus('failed');
      alert('Payment verification failed. Please contact support.');
    }
  };

  const verifyPayment = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 2000);
    });
  };

  const completeAppointmentBooking = async (appointmentDetails) => {
    try {
      // Update appointment status to confirmed
      const confirmedAppointment = {
        ...appointmentDetails,
        status: 'confirmed',
        payment: {
          status: 'completed',
          amount: paymentAmount,
          paymentId: paymentId,
          timestamp: new Date().toISOString(),
          method: 'Razorpay'
        }
      };

      // Save appointment to Django database
      console.log('Attempting to save appointment to database...');
      const savedAppointment = await handleSubmit(confirmedAppointment);
      console.log('Appointment saved to database:', savedAppointment);

      // Update appointment with database ID
      const finalAppointment = {
        ...confirmedAppointment,
        dbId: savedAppointment.dbId,
        savedToDatabase: true
      };

      // Handle booking through parent function
      if (handleBookAppointment) {
        handleBookAppointment(finalAppointment);
      }
      
      // Update local state
      setBookedAppointments(prev => [...prev, finalAppointment]);
      
      setShowPaymentModal(false);
      setSelectedDoctor(null);
      
      setTimeout(() => {
        const appointmentTypeText = 
          appointmentType === 'home' ? 'Home Consultation' : 
          appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment';
        
        alert(`✅ Payment Successful!\n\n${appointmentTypeText} booked successfully with Dr. ${appointmentDetails.doctorName}!\n\nPayment Amount: ₹${paymentAmount}\nDate: ${new Date(appointmentDetails.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\nTime: ${appointmentDetails.time}\n\nYour appointment has been confirmed and saved to the database!`);
        
        if (addNotification) {
          addNotification(
            'Appointment Confirmed',
            `Your ${appointmentType} appointment with Dr. ${appointmentDetails.doctorName} has been confirmed and saved.`,
            'appointment'
          );
        }
      }, 100);

    } catch (error) {
      console.error('Error completing appointment booking:', error);
      
      // Show error but still complete the booking locally
      alert(`Payment was successful but there was an error saving to the database. Please contact support.\n\nError: ${error.message}`);
      
      // Still update local state even if database save fails
      if (handleBookAppointment) {
        handleBookAppointment(appointmentDetails);
      }
      setBookedAppointments(prev => [...prev, appointmentDetails]);
      setShowPaymentModal(false);
      setSelectedDoctor(null);
    }
  };

  // Appointment Booking Modal
  const TimeSlotsModal = () => {
    if (!showTimeSlotsModal || !selectedDoctor) return null;

    const fee = appointmentType === 'home' 
      ? selectedDoctor.homeConsultFee 
      : appointmentType === 'video'
      ? selectedDoctor.videoConsultFee
      : selectedDoctor.consultationFee;

    // Generate next 7 days starting from tomorrow
    const next7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i + 1); // Start from tomorrow
      return {
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' })
      };
    });

    const getAvailableTimeSlots = () => {
      return selectedDoctor.availableSlots.filter(time => 
        isTimeSlotAvailable(selectedDoctor.id, selectedAppointmentDate, time, appointmentType)
      );
    };

    const availableTimeSlots = selectedAppointmentDate ? getAvailableTimeSlots() : [];

    // Get formatted date for display
    const getFormattedDate = () => {
      if (!selectedAppointmentDate) return '';
      const date = new Date(selectedAppointmentDate);
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    };

    return (
      <div style={modalOverlayStyle} onClick={(e) => {
        if (e.target === e.currentTarget) {
          setShowTimeSlotsModal(false);
        }
      }}>
        <div style={timeSlotsModalStyle} onClick={(e) => e.stopPropagation()}>
          <div style={modalHeaderStyle}>
            <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
              Book {appointmentType === 'home' ? 'Home Consultation' : 
                    appointmentType === 'video' ? 'Video Consultation' : 'Appointment'}
            </h3>
            <button 
              onClick={() => setShowTimeSlotsModal(false)} 
              style={closeModalButtonStyle} 
              type="button"
            >
              ×
            </button>
          </div>

          <div style={modalContentStyle}>
            {/* Doctor Info */}
            <div style={doctorModalInfoStyle}>
              <div style={doctorModalHeaderStyle}>
                <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>
                  {selectedDoctor.name}
                </h4>
                <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
                  {selectedDoctor.specialty} • {selectedDoctor.experience}
                </p>
                <div style={{ marginTop: '0.5rem' }}>
                  <span style={consultationFeeStyle}>
                    Fee: ₹{fee}
                  </span>
                </div>
              </div>

              {/* Priority Selection */}
              <div style={prioritySelectionStyle}>
                <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block', fontWeight: '600' }}>
                  Select Priority Level:
                </label>
                <div style={priorityButtonsStyle}>
                  <button
                    onClick={() => setSelectedPriority('L1')}
                    style={{
                      ...priorityButtonStyle,
                      backgroundColor: selectedPriority === 'L1' ? '#FEE2E2' : '#FFFFFF',
                      border: `2px solid ${selectedPriority === 'L1' ? '#DC2626' : '#E5E7EB'}`,
                      color: selectedPriority === 'L1' ? '#DC2626' : '#4F6F6B'
                    }}
                    type="button"
                    onMouseEnter={(e) => {
                      if (selectedPriority !== 'L1') {
                        e.currentTarget.style.backgroundColor = '#FEE2E2';
                        e.currentTarget.style.borderColor = '#DC2626';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPriority !== 'L1') {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.borderColor = '#E5E7EB';
                      }
                    }}
                  >
                    <span style={{ marginRight: '0.25rem' }}>⚠️</span>
                    High Priority
                  </button>
                  
                  <button
                    onClick={() => setSelectedPriority('L2')}
                    style={{
                      ...priorityButtonStyle,
                      backgroundColor: selectedPriority === 'L2' ? '#FEF3C7' : '#FFFFFF',
                      border: `2px solid ${selectedPriority === 'L2' ? '#D97706' : '#E5E7EB'}`,
                      color: selectedPriority === 'L2' ? '#D97706' : '#4F6F6B'
                    }}
                    type="button"
                    onMouseEnter={(e) => {
                      if (selectedPriority !== 'L2') {
                        e.currentTarget.style.backgroundColor = '#FEF3C7';
                        e.currentTarget.style.borderColor = '#D97706';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPriority !== 'L2') {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.borderColor = '#E5E7EB';
                      }
                    }}
                  >
                    <span style={{ marginRight: '0.25rem' }}>⏰</span>
                    Medium Priority
                  </button>
                  
                  <button
                    onClick={() => setSelectedPriority('L3')}
                    style={{
                      ...priorityButtonStyle,
                      backgroundColor: selectedPriority === 'L3' ? '#D1FAE5' : '#FFFFFF',
                      border: `2px solid ${selectedPriority === 'L3' ? '#059669' : '#E5E7EB'}`,
                      color: selectedPriority === 'L3' ? '#059669' : '#4F6F6B'
                    }}
                    type="button"
                    onMouseEnter={(e) => {
                      if (selectedPriority !== 'L3') {
                        e.currentTarget.style.backgroundColor = '#D1FAE5';
                        e.currentTarget.style.borderColor = '#059669';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPriority !== 'L3') {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.borderColor = '#E5E7EB';
                      }
                    }}
                  >
                    <span style={{ marginRight: '0.25rem' }}>✅</span>
                    Low Priority
                  </button>
                </div>
              </div>

              {/* Date Selection */}
              <div style={dateSelectionStyle}>
                <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block', fontWeight: '600' }}>
                  Select Date:
                </label>
                <div style={dateGridStyle}>
                  {next7Days.map((day) => (
                    <button
                      key={day.date}
                      onClick={() => {
                        setSelectedAppointmentDate(day.date);
                        setSelectedAppointmentTime(''); // Reset time when date changes
                      }}
                      style={{
                        ...dateGridButtonStyle,
                        backgroundColor: day.date === selectedAppointmentDate ? '#009688' : '#FFFFFF',
                        color: day.date === selectedAppointmentDate ? '#FFFFFF' : '#124441',
                        border: `1px solid ${day.date === selectedAppointmentDate ? '#009688' : '#E0F2F1'}`,
                        fontWeight: day.date === selectedAppointmentDate ? '600' : '500'
                      }}
                      type="button"
                      onMouseEnter={(e) => {
                        if (day.date !== selectedAppointmentDate) {
                          e.currentTarget.style.backgroundColor = '#E0F2F1';
                          e.currentTarget.style.borderColor = '#009688';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (day.date !== selectedAppointmentDate) {
                          e.currentTarget.style.backgroundColor = '#FFFFFF';
                          e.currentTarget.style.borderColor = '#E0F2F1';
                        }
                      }}
                    >
                      <div style={{
                        fontSize: '0.85rem',
                        opacity: day.date === selectedAppointmentDate ? 0.9 : 0.7
                      }}>
                        {day.day}
                      </div>
                      <div style={{
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        margin: '0.25rem 0'
                      }}>
                        {day.dateNum}
                      </div>
                      <div style={{
                        fontSize: '0.85rem',
                        opacity: day.date === selectedAppointmentDate ? 0.9 : 0.7
                      }}>
                        {day.month}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedAppointmentDate && (
                <div style={timeSelectionStyle}>
                  <label style={{ color: '#4F6F6B', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'block', fontWeight: '600' }}>
                    Select Time Slot:
                  </label>
                  {availableTimeSlots.length === 0 ? (
                    <div style={noSlotsStyle}>
                      <p style={{ color: '#DC2626', margin: 0, fontSize: '0.9rem' }}>
                        No available slots for {appointmentType} consultation on this date. Please select another date.
                      </p>
                    </div>
                  ) : (
                    <div style={timeSlotsGridStyle}>
                      {availableTimeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedAppointmentTime(time)}
                          style={{
                            ...timeSlotButtonStyle,
                            backgroundColor: time === selectedAppointmentTime ? '#009688' : '#FFFFFF',
                            color: time === selectedAppointmentTime ? '#FFFFFF' : '#124441',
                            border: `1px solid ${time === selectedAppointmentTime ? '#009688' : '#E0F2F1'}`,
                            fontWeight: time === selectedAppointmentTime ? '600' : '500'
                          }}
                          type="button"
                          onMouseEnter={(e) => {
                            if (time !== selectedAppointmentTime) {
                              e.currentTarget.style.backgroundColor = '#E0F2F1';
                              e.currentTarget.style.borderColor = '#009688';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (time !== selectedAppointmentTime) {
                              e.currentTarget.style.backgroundColor = '#FFFFFF';
                              e.currentTarget.style.borderColor = '#E0F2F1';
                            }
                          }}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Appointment Details Summary - Like in your screenshot */}
              {(selectedAppointmentDate || selectedPriority) && (
                <div style={appointmentDetailsSummaryStyle}>
                  <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>
                    Appointment Details
                  </h4>
                  
                  <div style={detailsGridStyle}>
                    <div style={detailItemStyle}>
                      <div style={detailLabelStyle}>Date:</div>
                      <div style={detailValueStyle}>
                        {selectedAppointmentDate ? getFormattedDate() : 'Not selected'}
                      </div>
                    </div>
                    
                    {selectedAppointmentTime && (
                      <div style={detailItemStyle}>
                        <div style={detailLabelStyle}>Time:</div>
                        <div style={detailValueStyle}>{selectedAppointmentTime}</div>
                      </div>
                    )}
                    
                    <div style={detailItemStyle}>
                      <div style={detailLabelStyle}>Type:</div>
                      <div style={detailValueStyle}>
                        {appointmentType === 'home' ? 'Home Consultation' : 
                         appointmentType === 'video' ? 'Video Consultation' : 'Clinic Visit'}
                      </div>
                    </div>
                    
                    {selectedPriority && (
                      <div style={detailItemStyle}>
                        <div style={detailLabelStyle}>Priority:</div>
                        <div style={detailValueStyle}>
                          {selectedPriority === 'L1' && 'High Priority'}
                          {selectedPriority === 'L2' && 'Medium Priority'}
                          {selectedPriority === 'L3' && 'Low Priority'}
                        </div>
                      </div>
                    )}
                    
                    <div style={detailItemStyle}>
                      <div style={detailLabelStyle}>Doctor:</div>
                      <div style={detailValueStyle}>{selectedDoctor.name}</div>
                    </div>
                    
                    <div style={detailItemStyle}>
                      <div style={detailLabelStyle}>Specialty:</div>
                      <div style={detailValueStyle}>{selectedDoctor.specialty}</div>
                    </div>
                    
                    <div style={detailItemStyle}>
                      <div style={detailLabelStyle}>Fee:</div>
                      <div style={{ ...detailValueStyle, color: '#009688', fontWeight: '700' }}>
                        ₹{fee}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Confirmation Buttons Section */}
          <div style={modalButtonsStyle}>
            <button 
              onClick={() => setShowTimeSlotsModal(false)} 
              style={cancelButtonStyle} 
              type="button"
            >
              Cancel
            </button>
            <button 
              onClick={handleConfirmAppointment} 
              disabled={!selectedAppointmentDate || !selectedAppointmentTime || availableTimeSlots.length === 0}
              style={confirmAppointmentButtonStyle} 
              type="button"
            >
              Book Appointment
              <div style={{ fontSize: '0.9rem', marginTop: '0.25rem', fontWeight: 'normal', opacity: 0.9 }}>
                Pay ₹{fee} to confirm
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Payment Modal
  const PaymentModal = () => {
    if (!showPaymentModal || !selectedDoctor || !pendingAppointment) return null;

    return (
      <div style={modalOverlayStyle} onClick={(e) => {
        if (e.target === e.currentTarget && paymentStatus !== 'processing') {
          setShowPaymentModal(false);
        }
      }}>
        <div style={paymentModalStyle} onClick={(e) => e.stopPropagation()}>
          <div style={paymentModalHeaderStyle}>
            <h3 style={{ color: '#124441', margin: 0, fontSize: '1.3rem' }}>
              Complete Payment
            </h3>
            {paymentStatus !== 'processing' && (
              <button 
                onClick={() => setShowPaymentModal(false)} 
                style={closeModalButtonStyle} 
                type="button"
              >
                ×
              </button>
            )}
          </div>

          <div style={paymentContentStyle}>
            {/* Payment Header */}
            <div style={paymentHeaderStyle}>
              <div style={paymentDoctorInfoStyle}>
                <h4 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>
                  Dr. {selectedDoctor.name}
                </h4>
                <p style={{ color: '#4F6F6B', margin: 0, fontSize: '0.9rem' }}>
                  {selectedDoctor.specialty}
                </p>
                <div style={appointmentDetailsStyle}>
                  <span style={{ color: '#124441', fontWeight: '600' }}>
                    {new Date(selectedAppointmentDate).toLocaleDateString('en-US', { 
                      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                    })}
                  </span>
                  <span style={{ color: '#4F6F6B' }}> at </span>
                  <span style={{ color: '#124441', fontWeight: '600' }}>
                    {selectedAppointmentTime}
                  </span>
                </div>
                <div style={{ marginTop: '0.25rem' }}>
                  <span style={{ 
                    backgroundColor: '#E0F2F1', 
                    color: '#124441',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {appointmentType === 'home' ? 'Home Consultation' : 
                     appointmentType === 'video' ? 'Video Consultation' : 'Clinic Appointment'}
                  </span>
                </div>
                {selectedPriority && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <PriorityBadge priority={selectedPriority} />
                  </div>
                )}
              </div>
              
              <div style={paymentAmountStyle}>
                <div style={amountLabelStyle}>Total Amount</div>
                <div style={amountValueStyle}>₹{paymentAmount}</div>
              </div>
            </div>

            {/* Payment Status */}
            {paymentStatus === 'processing' && (
              <div style={processingContainerStyle}>
                <div style={loadingSpinnerStyle}></div>
                <p style={{ color: '#124441', margin: '1rem 0 0 0', fontWeight: '600' }}>
                  Processing payment...
                </p>
              </div>
            )}

            {paymentStatus === 'success' && (
              <div style={successContainerStyle}>
                <div style={successIconStyle}>✓</div>
                <h4 style={{ color: '#059669', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
                  Payment Successful!
                </h4>
                <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
                  Your appointment has been confirmed and is being saved to the database.
                </p>
              </div>
            )}

            {paymentStatus === 'failed' && (
              <div style={failedContainerStyle}>
                <div style={failedIconStyle}>✕</div>
                <h4 style={{ color: '#DC2626', margin: '1rem 0 0.5rem 0', fontWeight: '600' }}>
                  Payment Failed
                </h4>
                <p style={{ color: '#4F6F6B', fontSize: '0.9rem' }}>
                  Please try again or use a different payment method.
                </p>
              </div>
            )}

            {/* Payment Options */}
            {paymentStatus === 'pending' && (
              <>
                <div style={paymentOptionsStyle}>
                  <h4 style={{ color: '#124441', margin: '0 0 1rem 0', fontSize: '1.1rem' }}>
                    Choose Payment Method
                  </h4>
                  
                  <button 
                    onClick={() => processPayment(pendingAppointment)}
                    disabled={paymentLoading}
                    style={razorpayButtonStyle}
                    type="button"
                  >
                    <div style={paymentMethodIconStyle}>💳</div>
                    <div>
                      <div style={paymentMethodNameStyle}>Credit/Debit Card</div>
                      <div style={paymentMethodDescStyle}>Pay with Razorpay</div>
                    </div>
                  </button>
                </div>

                <div style={securityInfoStyle}>
                  <div style={secureBadgeStyle}>🔒</div>
                  <span style={{ fontSize: '0.85rem', color: '#4F6F6B' }}>
                    Secure payment powered by Razorpay
                  </span>
                </div>
              </>
            )}

            {/* Action Buttons */}
            <div style={paymentButtonsStyle}>
              {paymentStatus === 'pending' && (
                <>
                  <button 
                    onClick={() => {
                      setShowPaymentModal(false);
                      setShowTimeSlotsModal(true);
                    }}
                    style={paymentCancelButtonStyle}
                    type="button"
                    disabled={paymentLoading}
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => processPayment(pendingAppointment)}
                    style={paymentConfirmButtonStyle(paymentLoading)}
                    type="button"
                    disabled={paymentLoading}
                  >
                    {paymentLoading ? 'Processing...' : `Pay ₹${paymentAmount}`}
                  </button>
                </>
              )}

              {paymentStatus === 'success' && (
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  style={paymentDoneButtonStyle}
                  type="button"
                >
                  Done
                </button>
              )}

              {paymentStatus === 'failed' && (
                <>
                  <button 
                    onClick={() => {
                      setShowPaymentModal(false);
                      setShowTimeSlotsModal(true);
                    }}
                    style={paymentCancelButtonStyle}
                    type="button"
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => {
                      setPaymentStatus('pending');
                      processPayment(pendingAppointment);
                    }}
                    style={paymentRetryButtonStyle}
                    type="button"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main render
  return (
    <div style={containerStyle}>
      {/* Header Section */}
      <div style={headerStyle}>
        <div>
          <h2 style={{ color: '#124441', margin: '0 0 0.5rem 0' }}>Book Consultation</h2>
          <p style={{ color: '#4F6F6B', margin: 0 }}>
            Find and book appointments with specialized doctors
          </p>
        </div>
        <div style={headerButtonsStyle}>
          <button 
            onClick={() => setActiveView('appointments')}
            style={backButtonStyle}
            type="button"
          >
            ← Back to Appointments
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div style={searchSectionStyle}>
        <div style={searchBoxContainerStyle}>
          <input
            type="text"
            placeholder="Search for doctors or medical conditions..."
            value={doctorSearchQuery}
            onChange={(e) => setDoctorSearchQuery(e.target.value)}
            style={searchInputStyle}
          />
        </div>
        
        <div style={filterButtonsStyle}>
          <button
            onClick={() => {
              setShowPediatricDoctors(!showPediatricDoctors);
              setShowPregnancyDoctors(false);
              setShowGeneralDoctors(false);
            }}
            style={filterButtonStyle(showPediatricDoctors)}
            type="button"
          >
            👶 Pediatric
          </button>
          <button
            onClick={() => {
              setShowPregnancyDoctors(!showPregnancyDoctors);
              setShowPediatricDoctors(false);
              setShowGeneralDoctors(false);
            }}
            style={filterButtonStyle(showPregnancyDoctors)}
            type="button"
          >
            🤰 Pregnancy
          </button>
          <button
            onClick={() => {
              setShowGeneralDoctors(!showGeneralDoctors);
              setShowPediatricDoctors(false);
              setShowPregnancyDoctors(false);
            }}
            style={filterButtonStyle(showGeneralDoctors)}
            type="button"
          >
            🏥 General
          </button>
        </div>
      </div>

      {/* Loading and Error States */}
      {loading && (
        <div style={loadingContainerStyle}>
          <div style={loadingSpinnerStyle}></div>
          <p style={{ color: '#124441', marginTop: '1rem' }}>Loading doctors...</p>
        </div>
      )}

      {error && (
        <div style={errorContainerStyle}>
          <p style={{ color: '#DC2626' }}>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            style={retryButtonStyle}
            type="button"
          >
            Retry
          </button>
        </div>
      )}

      {/* Doctors List */}
      {!loading && !error && (
        <div style={doctorsListStyle}>
          {!showPediatricDoctors && !showPregnancyDoctors && !showGeneralDoctors && (
            <div style={categorySectionStyle}>
              <h3 style={{ color: '#124441', marginBottom: '1rem' }}>All Specialists</h3>
              <p style={{ color: '#4F6F6B', marginBottom: '1rem' }}>
                Please select a category above to view doctors
              </p>
            </div>
          )}

          {showPediatricDoctors && (
            <div style={categorySectionStyle}>
              <h3 style={{ color: '#124441', marginBottom: '1rem' }}>👶 Pediatric Specialists ({filteredPediatricDoctors.length})</h3>
              {filteredPediatricDoctors.length === 0 ? (
                <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
                  No pediatric doctors found matching your search.
                </p>
              ) : (
                filteredPediatricDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id}
                    doctor={doctor}
                    getAppointmentDetails={getAppointmentDetails}
                    handleBookAppointmentClick={handleBookAppointmentClick}
                    handleBookHomeConsultationClick={handleBookHomeConsultationClick}
                    handleBookVideoConsultationClick={handleBookVideoConsultationClick}
                    handleStartVideoCallClick={handleStartVideoCallClick}
                  />
                ))
              )}
            </div>
          )}

          {showPregnancyDoctors && (
            <div style={categorySectionStyle}>
              <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🤰 Pregnancy Specialists ({filteredPregnancyDoctors.length})</h3>
              {filteredPregnancyDoctors.length === 0 ? (
                <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
                  No pregnancy doctors found matching your search.
                </p>
              ) : (
                filteredPregnancyDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id}
                    doctor={doctor}
                    getAppointmentDetails={getAppointmentDetails}
                    handleBookAppointmentClick={handleBookAppointmentClick}
                    handleBookHomeConsultationClick={handleBookHomeConsultationClick}
                    handleBookVideoConsultationClick={handleBookVideoConsultationClick}
                    handleStartVideoCallClick={handleStartVideoCallClick}
                  />
                ))
              )}
            </div>
          )}

          {showGeneralDoctors && (
            <div style={categorySectionStyle}>
              <h3 style={{ color: '#124441', marginBottom: '1rem' }}>🏥 General Doctors ({filteredGeneralDoctors.length})</h3>
              {filteredGeneralDoctors.length === 0 ? (
                <p style={{ color: '#4F6F6B', textAlign: 'center', padding: '2rem' }}>
                  No general doctors found matching your search.
                </p>
              ) : (
                filteredGeneralDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id}
                    doctor={doctor}
                    getAppointmentDetails={getAppointmentDetails}
                    handleBookAppointmentClick={handleBookAppointmentClick}
                    handleBookHomeConsultationClick={handleBookHomeConsultationClick}
                    handleBookVideoConsultationClick={handleBookVideoConsultationClick}
                    handleStartVideoCallClick={handleStartVideoCallClick}
                  />
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      <TimeSlotsModal />
      <PaymentModal />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// New Styles for Appointment Booking Modal
const priorityButtonStyle = {
  flex: 1,
  padding: '0.75rem',
  borderRadius: '10px',
  border: '2px solid #E5E7EB',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: '600',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s ease'
};

const dateGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(7, 1fr)',
  gap: '0.5rem'
};

const dateGridButtonStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '0.75rem',
  borderRadius: '10px',
  border: '1px solid #E0F2F1',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  minWidth: '60px'
};

const timeSlotButtonStyle = {
  padding: '0.75rem',
  borderRadius: '8px',
  border: '1px solid #E0F2F1',
  cursor: 'pointer',
  fontSize: '0.9rem',
  textAlign: 'center',
  transition: 'all 0.2s ease'
};

const appointmentDetailsSummaryStyle = {
  backgroundColor: '#F8FAFC',
  padding: '1.25rem',
  borderRadius: '12px',
  marginTop: '1.5rem',
  border: '1px solid #E2E8F0'
};

const detailsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '1rem'
};

const detailItemStyle = {
  display: 'flex',
  flexDirection: 'column'
};

const detailLabelStyle = {
  color: '#64748B',
  fontSize: '0.85rem',
  marginBottom: '0.25rem'
};

const detailValueStyle = {
  color: '#124441',
  fontWeight: '600',
  fontSize: '0.95rem'
};

// New Styles for Loading and Error States
const loadingContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4rem',
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
  border: '1px solid #E0F2F1',
  marginTop: '2rem'
};

const errorContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '3rem',
  backgroundColor: '#FEE2E2',
  borderRadius: '12px',
  border: '1px solid #FECACA',
  marginTop: '2rem',
  textAlign: 'center'
};

const retryButtonStyle = {
  backgroundColor: '#DC2626',
  color: 'white',
  padding: '0.75rem 1.5rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: '600',
  marginTop: '1rem',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#B91C1C',
    transform: 'translateY(-2px)'
  }
};

// Existing Styles (keep all your existing styles below)
const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '1.5rem',
  backgroundColor: '#FFFFFF',
  minHeight: '100vh'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  marginTop: '125px',
  paddingBottom: '1rem',
  borderBottom: '1px solid #E0F2F1'
};

const headerButtonsStyle = {
  display: 'flex',
  gap: '1rem'
};

const backButtonStyle = {
  backgroundColor: '#009688',
  color: 'white',
  padding: '0.75rem 1.5rem',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.95rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00796B',
    transform: 'translateY(-2px)'
  }
};

const searchSectionStyle = {
  marginBottom: '2rem'
};

const searchBoxContainerStyle = {
  position: 'relative',
  marginBottom: '1rem'
};

const searchInputStyle = {
  width: '100%',
  padding: '1rem 1.5rem',
  fontSize: '1rem',
  border: '2px solid #E0F2F1',
  borderRadius: '12px',
  outline: 'none',
  transition: 'border-color 0.3s ease',
  ':focus': {
    borderColor: '#009688'
  }
};

const filterButtonsStyle = {
  display: 'flex',
  gap: '1rem',
  flexWrap: 'wrap'
};

const filterButtonStyle = (isActive) => ({
  backgroundColor: isActive ? '#009688' : '#E0F2F1',
  color: isActive ? 'white' : '#4F6F6B',
  padding: '0.75rem 1.5rem',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.95rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: isActive ? '#00796B' : '#B2DFDB',
    transform: 'translateY(-2px)'
  }
});

const doctorsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

const categorySectionStyle = {
  backgroundColor: '#FFFFFF',
  padding: '1.5rem',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
  border: '1px solid #E0F2F1'
};

// Doctor Card Styles
const doctorCardStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '1.5rem',
  marginBottom: '1rem',
  boxShadow: '0 2px 8px rgba(18, 68, 65, 0.08)',
  border: '1px solid #E0F2F1',
  transition: 'all 0.3s ease',
  ':hover': {
    boxShadow: '0 4px 12px rgba(18, 68, 65, 0.12)',
    transform: 'translateY(-2px)'
  }
};

const doctorCardHeaderStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1rem',
  marginBottom: '1rem'
};

const doctorAvatarStyle = {
  width: '60px',
  height: '60px',
  backgroundColor: '#009688',
  color: 'white',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.5rem',
  fontWeight: '600'
};

const doctorBasicInfoStyle = {
  flex: 1
};

const doctorDetailsStyle = {
  marginBottom: '1rem'
};

const doctorMetaStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '0.75rem',
  marginTop: '1rem'
};

const metaItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

const metaLabelStyle = {
  color: '#009688',
  fontSize: '1rem'
};

const metaValueStyle = {
  color: '#4F6F6B',
  fontSize: '0.9rem'
};

const doctorActionsStyle = {
  display: 'flex',
  gap: '0.75rem',
  flexWrap: 'wrap'
};

const bookButtonStyle = {
  flex: 1,
  backgroundColor: '#009688',
  color: 'white',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00796B',
    transform: 'translateY(-2px)'
  }
};

const homeConsultButtonStyle = {
  flex: 1,
  backgroundColor: '#4DB6AC',
  color: 'white',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#26A69A',
    transform: 'translateY(-2px)'
  }
};

const videoButtonStyle = {
  flex: 1,
  backgroundColor: '#00796B',
  color: 'white',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00695C',
    transform: 'translateY(-2px)'
  }
};

const bookedButtonStyle = {
  flex: 1,
  backgroundColor: '#E0F2F1',
  color: '#4F6F6B',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'not-allowed',
  fontSize: '0.9rem',
  fontWeight: '600'
};

const appointmentStatusContainerStyle = {
  marginTop: '1rem'
};

const appointmentBadgeStyle = {
  backgroundColor: '#E0F2F1',
  padding: '0.75rem',
  borderRadius: '8px',
  marginBottom: '0.5rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const startVideoButtonStyle = {
  backgroundColor: '#00796B',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '6px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '0.85rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00695C'
  }
};

// Modal Styles
const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(18, 68, 65, 0.7)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 10000,
  padding: '1rem',
  animation: 'fadeIn 0.3s ease'
};

const timeSlotsModalStyle = {
  backgroundColor: 'white',
  borderRadius: '20px',
  width: '100%',
  maxWidth: '600px',
  maxHeight: '90vh',
  overflowY: 'auto',
  animation: 'fadeIn 0.3s ease'
};

const modalHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem',
  borderBottom: '1px solid #E0F2F1',
  backgroundColor: '#E0F2F1',
  borderTopLeftRadius: '20px',
  borderTopRightRadius: '20px'
};

const closeModalButtonStyle = {
  backgroundColor: 'transparent',
  border: 'none',
  fontSize: '2rem',
  color: '#4F6F6B',
  cursor: 'pointer',
  width: '40px',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  ':hover': {
    backgroundColor: '#B2DFDB',
    color: '#124441'
  }
};

const modalContentStyle = {
  padding: '1.5rem'
};

const doctorModalInfoStyle = {
  marginBottom: '1.5rem'
};

const doctorModalHeaderStyle = {
  marginBottom: '1.5rem',
  paddingBottom: '1rem',
  borderBottom: '1px solid #E0F2F1'
};

const consultationFeeStyle = {
  backgroundColor: '#E0F2F1',
  color: '#124441',
  padding: '0.5rem 1rem',
  borderRadius: '8px',
  fontSize: '0.9rem',
  fontWeight: '600',
  display: 'inline-block'
};

const prioritySelectionStyle = {
  marginBottom: '1.5rem'
};

const priorityButtonsStyle = {
  display: 'flex',
  gap: '0.75rem',
  marginBottom: '0.5rem'
};

const dateSelectionStyle = {
  marginBottom: '1.5rem'
};

const timeSelectionStyle = {
  marginBottom: '1.5rem'
};

const timeSlotsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
  gap: '0.5rem'
};

const noSlotsStyle = {
  backgroundColor: '#FEE2E2',
  padding: '1rem',
  borderRadius: '8px',
  textAlign: 'center',
  border: '1px solid #FECACA'
};

const modalButtonsStyle = {
  padding: '1.5rem',
  display: 'flex',
  gap: '1rem',
  borderTop: '1px solid #E0F2F1',
  backgroundColor: '#E0F2F1',
  borderBottomLeftRadius: '20px',
  borderBottomRightRadius: '20px'
};

const cancelButtonStyle = {
  flex: 1,
  backgroundColor: '#B2DFDB',
  color: '#4F6F6B',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#80CBC4',
    color: '#124441'
  }
};

const confirmAppointmentButtonStyle = {
  flex: 2,
  backgroundColor: '#009688',
  color: 'white',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00796B',
    transform: 'translateY(-2px)'
  },
  ':disabled': {
    backgroundColor: '#B2DFDB',
    cursor: 'not-allowed',
    transform: 'none'
  }
};

// Payment Modal Styles
const paymentModalStyle = {
  backgroundColor: 'white',
  borderRadius: '20px',
  width: '100%',
  maxWidth: '500px',
  maxHeight: '90vh',
  overflowY: 'auto',
  animation: 'fadeIn 0.3s ease'
};

const paymentModalHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem',
  borderBottom: '1px solid #E0F2F1',
  backgroundColor: '#E0F2F1',
  borderTopLeftRadius: '20px',
  borderTopRightRadius: '20px'
};

const paymentContentStyle = {
  padding: '1.5rem'
};

const paymentHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '2rem',
  paddingBottom: '1rem',
  borderBottom: '1px solid #E0F2F1'
};

const paymentDoctorInfoStyle = {
  flex: 1
};

const appointmentDetailsStyle = {
  marginTop: '0.5rem',
  fontSize: '0.9rem',
  color: '#4F6F6B'
};

const paymentAmountStyle = {
  textAlign: 'right'
};

const amountLabelStyle = {
  fontSize: '0.9rem',
  color: '#4F6F6B',
  marginBottom: '0.25rem'
};

const amountValueStyle = {
  fontSize: '1.8rem',
  fontWeight: '700',
  color: '#009688'
};

const processingContainerStyle = {
  textAlign: 'center',
  padding: '2rem 0'
};

const loadingSpinnerStyle = {
  width: '50px',
  height: '50px',
  border: '4px solid #f3f3f3',
  borderTop: '4px solid #009688',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  margin: '0 auto'
};

const successContainerStyle = {
  textAlign: 'center',
  padding: '2rem',
  backgroundColor: '#E0F2F1',
  borderRadius: '12px',
  margin: '1rem 0'
};

const successIconStyle = {
  width: '60px',
  height: '60px',
  backgroundColor: '#009688',
  color: 'white',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '2rem',
  margin: '0 auto'
};

const failedContainerStyle = {
  textAlign: 'center',
  padding: '2rem',
  backgroundColor: '#FEE2E2',
  borderRadius: '12px',
  margin: '1rem 0'
};

const failedIconStyle = {
  width: '60px',
  height: '60px',
  backgroundColor: '#DC2626',
  color: 'white',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '2rem',
  margin: '0 auto'
};

const paymentOptionsStyle = {
  marginBottom: '1.5rem'
};

const razorpayButtonStyle = {
  backgroundColor: '#E0F2F1',
  border: '2px solid #B2DFDB',
  borderRadius: '12px',
  padding: '1rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  textAlign: 'left',
  width: '100%',
  ':hover': {
    borderColor: '#009688',
    backgroundColor: '#B2DFDB'
  }
};

const paymentMethodIconStyle = {
  fontSize: '1.5rem',
  width: '40px',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const paymentMethodNameStyle = {
  fontSize: '0.95rem',
  fontWeight: '600',
  color: '#124441'
};

const paymentMethodDescStyle = {
  fontSize: '0.8rem',
  color: '#4F6F6B',
  marginTop: '0.25rem'
};

const securityInfoStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '1rem',
  backgroundColor: '#E0F2F1',
  borderRadius: '8px',
  marginBottom: '1rem'
};

const secureBadgeStyle = {
  fontSize: '1rem'
};

const paymentButtonsStyle = {
  display: 'flex',
  gap: '1rem'
};

const paymentCancelButtonStyle = {
  flex: 1,
  backgroundColor: '#B2DFDB',
  color: '#4F6F6B',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#80CBC4',
    color: '#124441'
  }
};

const paymentConfirmButtonStyle = (isDisabled) => ({
  flex: 1,
  backgroundColor: isDisabled ? '#B2DFDB' : '#009688',
  color: 'white',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: isDisabled ? 'not-allowed' : 'pointer',
  transition: 'all 0.3s ease',
  opacity: isDisabled ? 0.7 : 1,
  ':hover': !isDisabled ? {
    backgroundColor: '#00796B',
    transform: 'translateY(-2px)'
  } : {}
});

const paymentDoneButtonStyle = {
  flex: 1,
  backgroundColor: '#009688',
  color: 'white',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#00796B',
    transform: 'translateY(-2px)'
  }
};

const paymentRetryButtonStyle = {
  flex: 1,
  backgroundColor: '#DC2626',
  color: 'white',
  padding: '0.875rem',
  borderRadius: '12px',
  border: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  ':hover': {
    backgroundColor: '#B91C1C',
    transform: 'translateY(-2px)'
  }
};

export default ConsultationView;