import { MongooseModule } from '@nestjs/mongoose';

export const DatabaseProvider = MongooseModule.forRoot(
  process.env.MONGO_URI || 'mongodb://localhost:27017/redbus-web-lite',
  {
    autoIndex: true
  }
);
