/**
 * Barrel entrypoint for Cloudflare Worker onboarding & activation routes.
 * Implementation is modularized under `./onboard/`.
 */

export {
  handleActivateRequest,
  handleInternalQueueComplete,
  handleInternalQueueFetch,
  handleOnboardStatusRequest,
  handleRepoInfoRequest,
  maybeHandleAutoOnboard,
} from "./onboard/handlers";

export {
  detectReadmeLang,
  isValidRepoSlugParts,
  readmeContainsRepoZdocLink,
  type OnboardEnv,
  type OnboardOutcome,
} from "./onboard/utils";
