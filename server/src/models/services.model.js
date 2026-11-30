const mongoose = require('mongoose');

const servicesSchema = new mongoose.Schema({
    serviceName: {type: String, required: [true, "service name is required"]},
    serviceUrl: {type: String, required: [true, "service url is required"]},
    serviceAPI: {type: String, required: [true, "service API is required"]},
    serviceAccessUserRole: {type: String, required: [true, "service access user role is required"], default: "admin", enum: ["admin", "manager", "user"]},
});

const ServicesModel = mongoose.model('services', servicesSchema);

module.exports = ServicesModel