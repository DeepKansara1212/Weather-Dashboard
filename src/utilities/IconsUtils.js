const weatherIcons = import.meta.glob('../assets/icons/*.png', {
  eager: true,
  import: 'default'
});

export function weatherIcon(imageName) {
  return (
    weatherIcons[`../assets/icons/${imageName}`] ??
    weatherIcons['../assets/icons/unknown.png']
  );
}
