import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

actor {
  let tasbihCounters = Map.empty<Text, Nat>();
  var quizHighScore : Nat = 0;
  var madhab : Text = "None";

  type CountEntry = {
    dhikrType : Text;
    count : Nat;
    timestamp : Time.Time;
  };

  public shared ({ caller }) func initializeTasbihCounters() : async () {
    if (isRegisteredInternal(caller)) {
      Runtime.trap("User already registered");
    };
    tasbihCounters.add("alhamdulillah", 0);
    tasbihCounters.add("subhanallah", 0);
    tasbihCounters.add("allahuakbar", 0);
    tasbihCounters.add("lailahaillallah", 0);
    tasbihCounters.add("durood", 0);
    tasbihCounters.add("astaghfirullah", 0);
  };

  public query ({ caller }) func getCounter(dhikrType : Text) : async Nat {
    switch (tasbihCounters.get(dhikrType)) {
      case (null) { Runtime.trap("Counter does not exist") };
      case (?count) { count };
    };
  };

  public shared ({ caller }) func incrementCounter(dhikrType : Text) : async () {
    switch (tasbihCounters.get(dhikrType)) {
      case (null) { Runtime.trap("Counter does not exist") };
      case (?count) {
        let newCount = count + 1;
        tasbihCounters.add(dhikrType, newCount);
      };
    };
  };

  public shared ({ caller }) func resetCounter(dhikrType : Text) : async () {
    if (not tasbihCounters.containsKey(dhikrType)) {
      Runtime.trap("Counter does not exist");
    };
    tasbihCounters.add(dhikrType, 0);
  };

  public shared ({ caller }) func setMadhab(newMadhab : Text) : async () {
    madhab := newMadhab;
  };

  public query ({ caller }) func getMadhab() : async Text {
    madhab;
  };

  public shared ({ caller }) func saveQuizScore(score : Nat) : async () {
    if (score > quizHighScore) {
      quizHighScore := score;
    };
  };

  public query ({ caller }) func getHighScore() : async Nat {
    quizHighScore;
  };

  func isRegisteredInternal(_who : Principal) : Bool {
    false;
  };
};
