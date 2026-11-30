const ServicesModel = require('../models/services.model');

async function newService(req, res) {
    const {serviceName, serviceUrl, serviceAPI, serviceAccessUserRole} = req.body
    const missFiled = [];
    if(!serviceName) missFiled.push("service name");
    if(!serviceUrl) missFiled.push("service URL");
    if(!serviceAPI) missFiled.push("service API");
    if(!serviceAccessUserRole) missFiled.push("service access user role");
    if(missFiled.length > 0) {
        return res.status(400).json({
            message: `${missFiled.join(' and ')} ${missFiled > 1 ? 'are' : 'is'} required`
        })
    }

    const createService = await ServicesModel.create({
        serviceName,
        serviceUrl,
        serviceAPI,
        serviceAccessUserRole
    })

    res.status(200).json({
        message: "service created successfully !",
        service: [
            {serviceName: createService.serviceName,
            serviceUrl: createService.serviceUrl,
            serviceAPI: createService.serviceAPI},
        ]
    })
}

module.exports = {
    newService
}