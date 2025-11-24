"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseProvider = void 0;
const mongoose_1 = require("@nestjs/mongoose");
exports.DatabaseProvider = mongoose_1.MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/redbus-web-lite', {
    autoIndex: true
});
//# sourceMappingURL=mongo.provider.js.map