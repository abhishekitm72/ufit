/**
 * Shared options for every Mongoose schema: timestamps, `id` instead of `_id`
 * in JSON, no `__v`, and per-model fields that must never leave the server.
 *
 * @param {{ hidden?: string[] }} [options]
 */
export function schemaOptions({ hidden = [] } = {}) {
  return {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret._id;
        for (const field of hidden) delete ret[field];
        return ret;
      },
    },
  };
}
