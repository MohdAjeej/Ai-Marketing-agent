import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    company: String,
    contact: String,
    role: String,
    linkedin: String,
    phone: String,
    email: String,
    industry: String,
    region: String,
    size: String,
    source: String,
    signals: [String],
    score: Number,
    priority: String,
  },
  { _id: false },
);

const proposalSchema = new mongoose.Schema(
  {
    title: String,
    points: [String],
  },
  { _id: false },
);

const emailDraftSchema = new mongoose.Schema(
  {
    company: String,
    to: String,
    subject: String,
    body: String,
  },
  { _id: false },
);

const campaignSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    config: { type: Object, required: true },
    markets: [[String]],
    targetLeads: [leadSchema],
    proposals: [proposalSchema],
    emails: [emailDraftSchema],
  },
  { timestamps: true },
);

export const Campaign = mongoose.model("Campaign", campaignSchema);
