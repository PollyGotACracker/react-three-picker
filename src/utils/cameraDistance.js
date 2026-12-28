const BASE_ASPECT = 1.4;

// 화면이 기준보다 좁으면 장면 전체가 보이도록 카메라를 멀리 둔다.
export const getCameraDistanceScale = (aspect) => Math.max(1, BASE_ASPECT / aspect);
