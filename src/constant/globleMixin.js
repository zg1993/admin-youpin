const version_ability = {
  "custom_rent":["vip","primary"],//自定义租金
  "short_lease":["vip"],//短租租金
  "max_lease":["primary"],//短租租金
  "online":["0"],//线上发货
  "offline":["1"],//线下发货
  "buer":["1"],//布尔风控
  "pudao":["2"],//朴道风控
  "bairong":["3"],//百融风控
}
const globleMixin = {
  methods : {
    enable(key,versions = process.env.VUE_APP_VERSION){
      var values = versions.split(",");
      if (values.length>1){
        for (const v of values) {
          if (version_ability[key]&&version_ability[key].includes(v)){
            return true;
          }
        }
      }else{
        if (version_ability[key]&&version_ability[key].includes(values[0])){
          return true;
        }
      }
      return false;
    }
  }
}

export default globleMixin
