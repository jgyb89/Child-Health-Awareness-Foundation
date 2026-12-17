import accountBalanceRaw from '@material-symbols/svg-400/rounded/account_balance.svg?raw';
import callRaw from '@material-symbols/svg-400/rounded/call.svg?raw';
import campaignRaw from '@material-symbols/svg-400/rounded/campaign.svg?raw';
import checkRaw from '@material-symbols/svg-400/rounded/check.svg?raw';
import childCareRaw from '@material-symbols/svg-400/rounded/child_care.svg?raw';
import dentistryRaw from '@material-symbols/svg-400/rounded/dentistry.svg?raw';
import diversity3Raw from '@material-symbols/svg-400/rounded/diversity_3.svg?raw';
import factCheckRaw from '@material-symbols/svg-400/rounded/fact_check.svg?raw';
import favoriteRaw from '@material-symbols/svg-400/rounded/favorite.svg?raw';
import groupsRaw from '@material-symbols/svg-400/rounded/groups.svg?raw';
import handshakeRaw from '@material-symbols/svg-400/rounded/handshake.svg?raw';
import healingRaw from '@material-symbols/svg-400/rounded/healing.svg?raw';
import healthAndSafetyRaw from '@material-symbols/svg-400/rounded/health_and_safety.svg?raw';
import localHospitalRaw from '@material-symbols/svg-400/rounded/local_hospital.svg?raw';
import locationOnRaw from '@material-symbols/svg-400/rounded/location_on.svg?raw';
import mailRaw from '@material-symbols/svg-400/rounded/mail.svg?raw';
import medicalServicesRaw from '@material-symbols/svg-400/rounded/medical_services.svg?raw';
import monitoringRaw from '@material-symbols/svg-400/rounded/monitoring.svg?raw';
import nutritionRaw from '@material-symbols/svg-400/rounded/nutrition.svg?raw';
import recordVoiceOverRaw from '@material-symbols/svg-400/rounded/record_voice_over.svg?raw';
import scheduleRaw from '@material-symbols/svg-400/rounded/schedule.svg?raw';
import stethoscopeRaw from '@material-symbols/svg-400/rounded/stethoscope.svg?raw';
import surgicalRaw from '@material-symbols/svg-400/rounded/surgical.svg?raw';
import verifiedUserRaw from '@material-symbols/svg-400/rounded/verified_user.svg?raw';
import volunteerActivismRaw from '@material-symbols/svg-400/rounded/volunteer_activism.svg?raw';
import workRaw from '@material-symbols/svg-400/rounded/work.svg?raw';
import workspacePremiumRaw from '@material-symbols/svg-400/rounded/workspace_premium.svg?raw';

const RAW_ICONS = {
  account_balance: accountBalanceRaw,
  call: callRaw,
  campaign: campaignRaw,
  check: checkRaw,
  child_care: childCareRaw,
  dentistry: dentistryRaw,
  diversity_3: diversity3Raw,
  fact_check: factCheckRaw,
  favorite: favoriteRaw,
  groups: groupsRaw,
  handshake: handshakeRaw,
  healing: healingRaw,
  health_and_safety: healthAndSafetyRaw,
  local_hospital: localHospitalRaw,
  location_on: locationOnRaw,
  mail: mailRaw,
  medical_services: medicalServicesRaw,
  monitoring: monitoringRaw,
  nutrition: nutritionRaw,
  record_voice_over: recordVoiceOverRaw,
  schedule: scheduleRaw,
  stethoscope: stethoscopeRaw,
  surgical: surgicalRaw,
  verified_user: verifiedUserRaw,
  volunteer_activism: volunteerActivismRaw,
  work: workRaw,
  workspace_premium: workspacePremiumRaw,
} as const;

export type IconName = keyof typeof RAW_ICONS;

export function renderIcon(
  name: IconName,
  options?: { readonly size?: number; readonly className?: string },
): string {
  const size = options?.size ?? 22;
  const classes = options?.className ? `ms-icon ${options.className}` : 'ms-icon';
  return RAW_ICONS[name].replace(
    /^<svg\b[^>]*>/,
    `<svg xmlns="http://www.w3.org/2000/svg" class="${classes}" width="${size}" height="${size}" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true" focusable="false">`,
  );
}
