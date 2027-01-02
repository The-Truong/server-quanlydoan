import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    websiteName: String,
    phone: String,
    email: String,
    address: String,
    logo: String,
    favicon: String,
    categoryIdSection4: String,
  }
)

const SettingWebsiteInfo = mongoose.model('SettingWebsiteInfo', schema, 'setting-website-info');

export default SettingWebsiteInfo;