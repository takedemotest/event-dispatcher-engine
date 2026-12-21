import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { createTokenBucket } from './dispatcher-core/rate-limiter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  protected readonly title = signal('event-dispatcher-engine');
  ngOnInit(): void {  
    (window as unknown as Record<string, unknown>)['testBucket'] = ()=> {
      const bucket = createTokenBucket({capacity: 10, refillPerSec: 2});
      console.log(bucket(1)); // Consume 1 token
      console.log(bucket(5));
      console.log(bucket(10)); // Consume 10 tokens
    };
  }
}
