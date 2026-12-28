# React Three Picker

3D 화면에서 물체를 클릭해 선택하는 React Three Fiber 데모

[데모](https://pollygotacracker.github.io/react-three-picker/)

| 빵 | 상자 |
| :-: | :-: |
| ![빵 장면에서 Short Baguette를 선택한 화면](docs/bread.png) | ![상자 장면에서 BOX3을 선택한 화면](docs/box.png) |

## 주요 기능

- **물체 선택**: 클릭한 물체를 들어 올리고 색상과 이름표로 표시
- **선택 해제**: 빈 곳을 클릭하면 해제
- **화면 회전과 확대**: 드래그와 휠로 조작하며 선택 상태 유지
- **장면 전환**: 3D 모델을 불러온 빵 장면과 코드로 배치한 상자 장면

## 기술 스택

- [React](https://react.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/), [Drei](https://drei.docs.pmnd.rs/)
- [Vite](https://vite.dev/)

## 로컬 실행

Node.js 20 이상이 필요하다.

```bash
# 의존성 설치
npm ci

# 개발 서버 실행
npm run dev
```

터미널에 표시된 주소로 접속한다.

## 상자 배치 변경

`src/scenes/BoxScene.jsx`의 `BOX_COUNT`와 `ROW_COUNT`를 바꾸면 상자 위치와 받침대 크기가 함께 계산된다.

```bash
# 배치 계산 테스트
npm test
```

## 모델 출처

[FREE | Bread Pack (CS2)](https://sketchfab.com/3d-models/free-bread-pack-cs2-5521aa7c020a48a9b6f1ee9c0c055d2e) by [6lucius](https://sketchfab.com/6lucius), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
