import mongoose from 'mongoose';

const apointmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    professor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },

    timeslot: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    }


})

const Appointment = new mongoose.model("Appointment", appointmentSchema);
export default Appointment;