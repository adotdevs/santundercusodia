const UserRestriction = require("../models/usersRestrictions");

function normalizeSiteCurrency(value) {
  return value === "EUR" ? "EUR" : "USD";
}

function formatRestrictionsResponse(settings) {
  if (!settings) {
    return {
      withdrawal2Fa: false,
      requireEmailVerification: true,
      walletEnabled: true,
      siteCurrency: "USD",
    };
  }

  return {
    _id: settings._id,
    withdrawal2Fa: settings.withdrawal2Fa,
    requireEmailVerification: settings.requireEmailVerification,
    walletEnabled: settings.walletEnabled,
    siteCurrency: normalizeSiteCurrency(settings.siteCurrency),
  };
}

/**
 * Returns a single canonical restrictions document.
 * Merges and removes duplicates if multiple exist in the collection.
 */
async function getCanonicalRestrictions() {
  const all = await UserRestriction.find().sort({ createdAt: 1 }).lean();

  if (all.length === 0) {
    const created = await UserRestriction.create({ siteCurrency: "USD" });
    return created.toObject();
  }

  const canonical = all[0];

  if (all.length === 1) {
    if (!canonical.siteCurrency) {
      await UserRestriction.collection.updateOne(
        { _id: canonical._id },
        { $set: { siteCurrency: "USD" } }
      );
      return UserRestriction.findById(canonical._id).lean();
    }
    return canonical;
  }

  let siteCurrency = "USD";
  for (let i = all.length - 1; i >= 0; i -= 1) {
    const value = all[i].siteCurrency;
    if (value === "EUR" || value === "USD") {
      siteCurrency = value;
      break;
    }
  }

  const merged = {
    withdrawal2Fa: all.some((doc) => doc.withdrawal2Fa === true),
    requireEmailVerification: !all.some(
      (doc) => doc.requireEmailVerification === false
    ),
    walletEnabled: !all.some((doc) => doc.walletEnabled === false),
    siteCurrency,
  };

  await UserRestriction.collection.updateOne(
    { _id: canonical._id },
    { $set: merged }
  );

  const duplicateIds = all.slice(1).map((doc) => doc._id);
  if (duplicateIds.length) {
    await UserRestriction.deleteMany({ _id: { $in: duplicateIds } });
  }

  return UserRestriction.findById(canonical._id).lean();
}

async function setSiteCurrency(settingsId, siteCurrency) {
  const normalized = normalizeSiteCurrency(siteCurrency);

  await UserRestriction.collection.updateOne(
    { _id: settingsId },
    { $set: { siteCurrency: normalized } }
  );

  return UserRestriction.findById(settingsId).lean();
}

module.exports = {
  getCanonicalRestrictions,
  formatRestrictionsResponse,
  setSiteCurrency,
  normalizeSiteCurrency,
};
