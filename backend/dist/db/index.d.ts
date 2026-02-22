import mongoose from 'mongoose';
declare const userModel: mongoose.Model<{
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
}, mongoose.Document<unknown, {}, {
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    [path: string]: mongoose.SchemaDefinitionProperty<undefined, any, any>;
} | {
    [x: string]: mongoose.SchemaDefinitionProperty<any, any, mongoose.Document<unknown, {}, {
        firstName?: string | null;
        lastName?: string | null;
        password?: string | null;
        email?: string | null;
    }, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<{
        firstName?: string | null;
        lastName?: string | null;
        password?: string | null;
        email?: string | null;
    } & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, {
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    firstName?: string | null;
    lastName?: string | null;
    password?: string | null;
    email?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export { userModel };
//# sourceMappingURL=index.d.ts.map