function agacSkoru(cinsiyet, digerDil, yas, yanlisOrani) {
  if (yas <= 8.500000) {
    if (yanlisOrani <= 0.329368) {
      if (yanlisOrani <= 0.131911) {
        if (yanlisOrani <= 0.111727) {
          return 0.000000;
        }
        return 0.708990;
      }
      if (yanlisOrani <= 0.219375) {
        return 0.141516;
      }
      return 0.339470;
    }
    if (yanlisOrani <= 0.427815) {
      if (yanlisOrani <= 0.367284) {
        return 0.456625;
      }
      return 0.631515;
    }
    if (cinsiyet <= 0.500000) {
      return 0.000000;
    }
    return 0.440997;
  }
  if (yas <= 15.500000) {
    if (yanlisOrani <= 0.189592) {
      if (digerDil <= 0.500000) {
        return 0.600220;
      }
      return 0.428696;
    }
    if (yanlisOrani <= 0.191148) {
      return 0.868883;
    }
    return 0.565023;
  }
  if (yanlisOrani <= 0.055765) {
    return 0.000000;
  }
  if (yanlisOrani <= 0.102701) {
    return 0.873464;
  }
  return 0.649938;
}
