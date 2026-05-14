import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema({
    professorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    timeSlots: {
        type: [Date],
        required: true,
    }
})

const Availability = new mongoose.model("Availability", availabilitySchema);
export default Availability;