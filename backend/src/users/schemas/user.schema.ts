import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ default: 'E', enum: ['E','D','C','B','A','S'] })
  rank: string;

  @Prop({ default: 1 })
  level: number;

  @Prop({ default: 0 })
  totalXP: number;

  @Prop({
    type: {
      strength: { type: Number, default: 1 },
      discipline: { type: Number, default: 1 },
      focus: { type: Number, default: 1 },
      consistency: { type: Number, default: 1 },
      vitality: { type: Number, default: 1 },
    },
    default: {}
  })
  stats: Record<string, number>;
}

export const UserSchema = SchemaFactory.createForClass(User);