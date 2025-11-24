import { ArgumentMetadata, BadRequestException, PipeTransform } from '@nestjs/common';
import { isValidObjectId } from 'mongoose';

export class ParseObjectIdPipe implements PipeTransform<string> {
  transform(value: string, metadata: ArgumentMetadata) {
    if (!isValidObjectId(value)) {
      throw new BadRequestException(`${metadata.data || 'id'} must be a valid Mongo ObjectId`);
    }
    return value;
  }
}
